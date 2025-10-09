import { DataSet } from "vis-network/standalone";

// Helper function to construct URL and open window
export const openSLDWindow = (id, { networks }, oltName) => {
  const { networkDependencies, network } = networks;

  if (network) {
    // Find all child_uuid where parent_uuid matches network.id
    const dependencies = networkDependencies.filter(
      (dep) => dep.attributes.parent_uuid === network.id
    );

    const childUuids = dependencies
      .map((dep) => dep.attributes.child_uuid)
      .filter(Boolean)
      .join(",");

    const url = childUuids
      ? `/sld/${id}?olt=${oltName}&global_id=${childUuids}`
      : `/sld/${id}?olt=${oltName}`;
    window.open(url, "SLDTrackerWindow");
  }
};

// Build Vis.js options + dataset
export const CreateVisOptions = (nodes, edges) => {
  const data = {
    nodes: new DataSet(nodes),
    edges: new DataSet(edges),
  };

  const options = {
    edges: {
      // arrows: "to",
      font: { align: "middle", vadjust: 0 },
      width: 5,
      selectionWidth: 5,
      hoverWidth: 2,
      smooth: {
        enabled: false,
        type: "dynamic",
        roundness: 0.5,
      },
    },
    layout: {
      hierarchical: {
        direction: "LR",
        sortMethod: "directed",
        shakeTowards: "roots",
        levelSeparation: 500,
        nodeSpacing: 150,
        blockShifting: true,
        edgeMinimization: false,
        parentCentralization: false,
      },
    },
    physics: false,
    interaction: {
      dragNodes: true,
      dragView: true,
      zoomView: true,
    },
  };

  return { data, options };
};

// BFS child count
export const countSubChildren = (parentId, edges, nodes) => {
  const visited = new Set();
  const queue = [parentId];
  let count = 0;

  while (queue.length > 0) {
    const currentId = queue.shift();
    if (visited.has(currentId)) continue;
    visited.add(currentId);

    const children = edges
      .filter((edge) => edge.from === currentId)
      .map((edge) => edge.to);

    queue.push(...children);
    if (currentId !== parentId) {
      count++;
    }
  }

  return count;
};
