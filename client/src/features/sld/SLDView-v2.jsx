import { useCallback, useMemo, useRef, useState } from "react"; // Add useState
import { SearchContainer, SearchIcon, SearchInput } from "../../ui/SearchInput";
import {
  Container,
  ContainerNetwork,
  MessageContainer,
  SLDNetworkWrapper,
} from "./SLDStyle";
import Button from "../../ui/Button";
import { RiAiGenerate } from "react-icons/ri";
import { Network } from "vis-network/standalone";
import { useNetworkDependencies, useSLD } from "./useSLD";
import { useSearchParams } from "react-router-dom";
import TableOperations from "../../ui/TableOperations";
import { FilterAreaTracker } from "../cost_tracker/CostTrackerStyles";
import { createGetDisplayValue } from "../../services/apiDomainMapMetaData";
import { feeder_cabling_status, splice_reel_end } from "../../styles/Statuses";
import { resolveCssVar } from "../../utils/helpers";
import toast from "react-hot-toast";
import {
  countSubChildren,
  CreateVisOptions,
  openSLDWindow,
} from "../../utils/sldUtils";
import { CardStackContent } from "../civils/CivilStyles";
import { RFIBtn } from "../../ui/RFIBtn";

function SLDView() {
  const [searchParams, setSearchParams] = useSearchParams();
  const containerRef = useRef(null);
  const visNetworkRef = useRef(null);
  const [labelSearch, setLabelSearch] = useState("");

  const oltName = searchParams.get("olt_name") || "";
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

  const destroyNetwork = useCallback(() => {
    if (visNetworkRef.current) {
      try {
        if (containerRef.current) {
          visNetworkRef.current.destroy();
        }
      } catch (err) {
        console.warn("Error destroying network:", err);
      }
      visNetworkRef.current = null;
    }
  }, []);

  const handleInputChange = (e) => {
    searchParams.set("olt_name", e.target.value);
    setSearchParams(searchParams);
  };

  // Handle label search input change
  const handleLabelSearchChange = (e) => {
    setLabelSearch(e.target.value);
  };

  // Handle label search action
  const handleLabelSearch = useCallback(() => {
    if (!labelSearch || !visNetworkRef.current) return;

    const globalID = labelToGlobalID.get(labelSearch.trim());
    if (globalID) {
      visNetworkRef.current.selectNodes([globalID]);
      visNetworkRef.current.focus(globalID, {
        scale: 0.9,
        offset: { x: -200, y: 0 },
        animation: {
          duration: 1000,
          easingFunction: "easeInOutQuad",
        },
      });
    } else {
      alert("Label not found!");
      toast.error("Label not found!");
    }
  }, [labelSearch, labelToGlobalID]);

  // Generating Event for SLD
  const handleGenerateSLD = () => {
    setSearchParams(searchParams);
    if (!containerRef.current) return;

    // Splice Closures
    const nodes = mergeData.splice_closures.map((item) => {
      const nodeCSSVar = splice_reel_end[item.reel_end]; // "var(--color-blue-450)" or "var(--color-orange-200)"
      const nodeResolvedColor = resolveCssVar(nodeCSSVar);

      return {
        id: item.GlobalID,
        label: item.label,
        //group: item.enc_type,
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
          border: resolveCssVar("var(--color-grey-500)"),
          highlight: {
            background: nodeResolvedColor,
            border: nodeResolvedColor,
          },
        },
      };
    });

    // Feeder Cable
    const edges = mergeData.feeder_cables.map((item) => {
      const edgesCSSVar = feeder_cabling_status[item.cabling_status];
      const edgesResolvedColor = resolveCssVar(edgesCSSVar);

      const wideStatuses = [1, 4, 6, 8, 9, 10]; // 1=Pending, 4=Blockage, 6=Route Issue - WIP, 8=Route Issue - Access,9=Route Issue - Congested Duct,10=Route Issue -TM Required
      const completeStatus = 5;
      let edgeWidth;
      if (wideStatuses.includes(item.cabling_status)) {
        edgeWidth = 15;
      } else if (item.cabling_status === completeStatus) {
        edgeWidth = 10;
      } else {
        edgeWidth = 3;
      }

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
          size: 10,
          x: 3,
          y: 3,
        },
        label: item.label,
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

    destroyNetwork();
    visNetworkRef.current = new Network(containerRef.current, data, options);

    visNetworkRef.current.on("doubleClick", (params) => {
      const { edges: paramEdges, nodes: paramNodes } = params;

      // Handle edge event click for feeder_cables
      if (paramEdges.length > 0) {
        const edgeId = paramEdges[0];
        const edge = edges.find((e) => e.id === edgeId);

        const networks = {
          networkDependencies,
          network: edge,
        };
        openSLDWindow(edge.id, { networks }, oltName);
      }
      // Handle node event click for splice_closures
      if (paramNodes.length > 0) {
        const nodeId = paramNodes[0];
        const node = nodes.find((n) => n.id === nodeId);

        const networks = {
          networkDependencies,
          network: node,
        };
        openSLDWindow(node.id, { networks }, oltName);
      }
    });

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
          title: `${node.title}
          Sub-Network: ${count}`,
        });
      }
    });

    const maxSubChildNode = subChildCounts.reduce(
      (max, node) => (node.count > max.count ? node : max),
      { parentId: null, count: -1 }
    );

    if (maxSubChildNode.parentId && visNetworkRef.current) {
      visNetworkRef.current.focus(maxSubChildNode.parentId, {
        scale: 0.09,
        offset: { x: -200, y: 0 },
        animation: {
          duration: 1000,
          easingFunction: "easeInOutQuad",
        },
      });

      setTimeout(() => {
        visNetworkRef.current.moveTo({
          scale: 0.15,
          animation: {
            duration: 500,
            easingFunction: "easeInOutQuad",
          },
        });
      }, 1000);
    }
  };

  return (
    <Container>
      {/* <CardStackContent type="card-stack-expander">
        <RFIBtn $variation="medium" onClick={() => setIsExpanded(!isExpanded)}>
          <p>
            <strong>Polygon Tables & Attachments</strong>
            {isExpanded ? <FaAngleUp /> : <HiOutlineChevronDoubleDown />}
          </p>
        </RFIBtn>
      </CardStackContent> */}
      <TableOperations>
        <FilterAreaTracker>
          <SearchContainer type="sld">
            <label htmlFor="olt-search">OLT</label>
            <SearchInput
              id="olt-search"
              type="text"
              placeholder="OLT Number"
              maxLength={3}
              value={oltName}
              onChange={handleInputChange}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !isLoading && oltName) {
                  handleGenerateSLD();
                }
              }}
            />

            <Button
              onClick={handleGenerateSLD}
              disabled={isLoading || !oltName}
            >
              <RiAiGenerate size={17} />
              {isLoading ? "Loading..." : "Generate"}
            </Button>
          </SearchContainer>

          <SearchContainer>
            <SearchIcon />
            <SearchInput
              id="label-search"
              type="text"
              placeholder="Search Label"
              value={labelSearch}
              onChange={handleLabelSearchChange}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !isLoading && labelSearch) {
                  handleLabelSearch();
                }
              }}
            />
          </SearchContainer>
        </FilterAreaTracker>
      </TableOperations>
      <ContainerNetwork>
        {oltName && (
          <SLDNetworkWrapper ref={containerRef}>
            {isLoading && <MessageContainer>Loading SLD...</MessageContainer>}
          </SLDNetworkWrapper>
        )}

        {!oltName && !isLoading && (
          <MessageContainer $dimmed>
            {`Enter OLT (e.g., 209) and Generate.`}
          </MessageContainer>
        )}
      </ContainerNetwork>
    </Container>
  );
}

export default SLDView;
