import { useState, useCallback, useRef, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { Network } from "vis-network/standalone";
import toast from "react-hot-toast";

import { useNetworkDependencies, useSLD } from "./useSLD";
import { createGetDisplayValue } from "../../services/apiDomainMapMetaData";
import { feeder_cabling_status, splice_reel_end } from "../../styles/Statuses";
import { resolveCssVar } from "../../utils/helpers";
import {
  countSubChildren,
  CreateVisOptions,
  openSLDWindow,
} from "../../utils/sldUtils";

export function useSLDHandlers() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [labelSearch, setLabelSearch] = useState("");
  const [showLegend, setShowLegend] = useState(false);

  const containerRef = useRef(null);
  const visNetworkRef = useRef(null);

  const oltName = searchParams.get("olt_name") || "";

  // ---- fetch data ----
  const {
    sldData: spliceClosure,
    domainMap: spliceDomainMap,
    isLoading: loadingClosures,
  } = useSLD("splice_closures");

  const {
    sldData: feederCable,
    domainMap: feederDomainMap,
    isLoading: loadingCables,
  } = useSLD("feeder_cables");

  const { networkDependencies } = useNetworkDependencies(oltName);

  const isLoading = loadingClosures || loadingCables;
  const isDomainLoading = loadingClosures || loadingCables;

  // ---- domain maps ----
  const getSpliceDisplayValue = useMemo(
    () => createGetDisplayValue(spliceDomainMap, { isDomainLoading }),
    [spliceDomainMap, isDomainLoading]
  );

  const getFeederDisplayValue = useMemo(
    () => createGetDisplayValue(feederDomainMap, { isDomainLoading }),
    [feederDomainMap, isDomainLoading]
  );

  const labelToGlobalID = useMemo(() => {
    const map = new Map();
    spliceClosure.forEach((item) => {
      map.set(item.label, item.GlobalID);
    });
    return map;
  }, [spliceClosure]);

  const mergeData = useMemo(
    () => ({
      splice_closures: spliceClosure.map((item) => ({
        ...item,
        enc_type_display: getSpliceDisplayValue("enc_type", item.enc_type),
        status_display: getSpliceDisplayValue("status", item.status),
      })),
      feeder_cables: feederCable.map((item) => {
        const labelParts = item.label.split("-");
        const from = labelParts[0]?.split("/").pop().trim();
        const to = labelParts[1]?.trim();

        return {
          ...item,
          from: labelToGlobalID.get(from) || from,
          to: labelToGlobalID.get(to) || to,
          cab_type_display: getFeederDisplayValue("cab_type", item.cab_type),
          status_display: getFeederDisplayValue("status", item.status),
        };
      }),
    }),
    [
      spliceClosure,
      feederCable,
      getSpliceDisplayValue,
      getFeederDisplayValue,
      labelToGlobalID,
    ]
  );

  // ---- destroy old network ----
  const destroyNetwork = useCallback(() => {
    if (visNetworkRef.current) {
      try {
        visNetworkRef.current.destroy();
      } catch (err) {
        console.warn("Error destroying network:", err);
      }
      visNetworkRef.current = null;
    }
  }, []);

  // ---- handlers ----
  const handleInputChange = (e) => {
    searchParams.set("olt_name", e.target.value);
    setSearchParams(searchParams);
    setShowLegend(false);
  };

  const handleLabelSearchChange = (e) => setLabelSearch(e.target.value);

  const handleLabelSearch = useCallback(() => {
    if (!labelSearch || !visNetworkRef.current) return;
    const globalID = labelToGlobalID.get(labelSearch.trim());
    if (globalID) {
      visNetworkRef.current.selectNodes([globalID]);
      visNetworkRef.current.focus(globalID, {
        scale: 0.9,
        offset: { x: -200, y: 0 },
        animation: { duration: 1000, easingFunction: "easeInOutQuad" },
      });
    } else {
      toast.error("Label not found!");
    }
  }, [labelSearch, labelToGlobalID]);

  const handleGenerateSLD = useCallback(() => {
    if (!containerRef.current) return;

    // ---- build nodes ----
    const nodes = mergeData.splice_closures.map((item) => {
      const nodeCSSVar = splice_reel_end[item.reel_end];
      const nodeResolvedColor = resolveCssVar(nodeCSSVar);

      return {
        id: item.GlobalID,
        label: item.label,
        title: `OLT: ${item.olt_name}
          Status: ${getSpliceDisplayValue("status", item.status)}
          Type: ${getSpliceDisplayValue("enc_type", item.enc_type)}
          Size: ${getSpliceDisplayValue("enc_size", item.enc_size)}
          Homes: ${item.home_count}
          Reel_end: ${getSpliceDisplayValue("reel_end", item.reel_end)}`,
        font: {
          color:
            item.reel_end === 1
              ? resolveCssVar("var(--color-grey-0)")
              : resolveCssVar("var(--color-grey-900)"),
        },
        color: {
          background: nodeResolvedColor,
          border: resolveCssVar("var(--color-grey-900)"),
          highlight: {
            background: nodeResolvedColor,
            border: nodeResolvedColor,
          },
        },
      };
    });

    // ---- build edges ----
    const edges = mergeData.feeder_cables.map((item) => {
      const edgesCSSVar = feeder_cabling_status[item.cabling_status];
      const edgesResolvedColor = resolveCssVar(edgesCSSVar);

      const wideStatuses = [1, 4, 6, 8, 9, 10];
      const completeStatus = 5;
      let edgeWidth = wideStatuses.includes(item.cabling_status)
        ? 15
        : item.cabling_status === completeStatus
        ? 10
        : 10;

      const dependencies = networkDependencies.filter(
        (dep) => dep.attributes.parent_uuid === item.GlobalID
      );

      return {
        id: item.GlobalID,
        from: item.from,
        to: item.to,
        shadow: {
          enabled: true,
          color: "rgba(0,0,0,0.2)",
          size: 5,
          x: 3,
          y: 3,
        },
        // label: item.label + " | " + item.length + "m",
        label: `${item.label} \n\n ${item.length}m`,
        title: `Cable: ${item.label}
        Status: ${getFeederDisplayValue("status", item.status)}
        Length: ${item.length}
        Cabling Status: ${getFeederDisplayValue(
          "cabling_status",
          item.cabling_status
        )}`,
        font: {
          strokeWidth: 5,
          strokeColor: resolveCssVar("var(--color-grey-50)"),
        },
        length: parseFloat(item.length) || 200,
        width: edgeWidth,
        color: { color: edgesResolvedColor, highlight: edgesResolvedColor },
        dashes:
          item.cabling_status !== 5 && dependencies.length > 0
            ? [10, 30]
            : false,
      };
    });

    const { data, options } = CreateVisOptions(nodes, edges);

    // destroy & recreate network
    destroyNetwork();
    visNetworkRef.current = new Network(containerRef.current, data, options);

    // double click handler
    visNetworkRef.current.on("doubleClick", (params) => {
      const { edges: paramEdges, nodes: paramNodes } = params;

      if (paramEdges.length > 0) {
        const edgeId = paramEdges[0];
        const edge = edges.find((e) => e.id === edgeId);
        openSLDWindow(
          edge.id,
          { networks: { networkDependencies, network: edge } },
          oltName
        );
      }
      if (paramNodes.length > 0) {
        const nodeId = paramNodes[0];
        const node = nodes.find((n) => n.id === nodeId);
        openSLDWindow(
          node.id,
          { networks: { networkDependencies, network: node } },
          oltName
        );
      }
    });

    // add sub-child counts
    const parentNodes = [...new Set(edges.map((edge) => edge.from))];
    const subChildCounts = parentNodes.map((parentId) => ({
      parentId,
      count: countSubChildren(parentId, edges, nodes),
    }));

    subChildCounts.forEach(({ parentId, count }) => {
      const node = nodes.find((n) => n.id === parentId);
      if (node) {
        data.nodes.update({
          id: parentId,
          title: `${node.title}\nSub-Network: ${count}`,
        });
      }
    });

    const maxSubChildNode = subChildCounts.reduce(
      (max, node) => (node.count > max.count ? node : max),
      { parentId: null, count: -1 }
    );

    if (maxSubChildNode.parentId && visNetworkRef.current) {
      // initial view then will offset to negative x left
      visNetworkRef.current.focus(maxSubChildNode.parentId, {
        scale: 0.09,
        offset: { x: -200, y: 0 },
        animation: {
          duration: 700,
          easingFunction: "easeInOutQuad",
        },
      });

      // after generating it will zoom based on the seconds assigned
      setTimeout(() => {
        visNetworkRef.current.moveTo({
          scale: 0.3,
          animation: {
            duration: 500,
            easingFunction: "easeInOutQuad",
          },
        });
      }, 500);
    }

    setShowLegend(true);
  }, [
    mergeData,
    getSpliceDisplayValue,
    getFeederDisplayValue,
    networkDependencies,
    oltName,
    destroyNetwork,
  ]);

  return {
    oltName,
    isLoading,
    labelSearch,
    setLabelSearch,
    containerRef,
    visNetworkRef,
    handleInputChange,
    handleGenerateSLD,
    handleLabelSearchChange,
    handleLabelSearch,
    spliceClosure,
    feederCable,
    showLegend,
  };
}
