// contracts/v1/graph.ts — v1.1

export type GraphNodeType =
  | 'User' | 'Building' | 'Device' | 'SolarPanel' | 'Battery'
  | 'Resource' | 'Location' | 'EVStation' | 'WaterTank'
  | 'Transaction' | 'Prediction' | 'Alert'
  | 'ReGenCredit' | 'Permit' | 'DeliverySlot'
  | 'Producer' | 'Consumer';   // v1.1 additions

export type GraphEdgeType =
  | 'PRODUCES' | 'CONSUMES' | 'STORES' | 'LOCATED_AT' | 'OWNS'
  | 'SUPPLIES' | 'REQUIRES' | 'CONNECTED_TO' | 'GENERATES'
  | 'PREDICTS' | 'MATCHED_WITH' | 'TRANSFERRED_TO'
  | 'EARNS' | 'REDUCES' | 'HAS_DEVICE' | 'HAS_ALERT'
  | 'DEPENDS_ON';              // v1.1 addition

export interface GraphNode {
  id: string;
  type: GraphNodeType;
  properties: Record<string, unknown>;
  createdAt: number;
}

export interface GraphEdge {
  id: string;
  type: GraphEdgeType;
  sourceId: string;
  targetId: string;
  properties: Record<string, unknown>;
  createdAt: number;
}

export interface GraphQueryResult {
  nodes: GraphNode[];
  edges: GraphEdge[];
  paths?: GraphNode[][];
}

export interface KnowledgeGraphInterface {
  addNode(type: GraphNodeType, id: string, properties: Record<string, unknown>): void;
  removeNode(id: string): void;
  addEdge(type: GraphEdgeType, sourceId: string, targetId: string, properties?: Record<string, unknown>): void;
  removeEdge(id: string): void;
  getNode(id: string): GraphNode | null;
  getNeighbors(id: string, edgeType?: GraphEdgeType, depth?: number): GraphNode[];
  findPath(sourceId: string, targetId: string): GraphNode[];
  query(filter: Partial<GraphNode>): GraphQueryResult;
}
