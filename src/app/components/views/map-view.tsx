import { useState, useCallback, useMemo, useEffect } from 'react';
import ReactFlow, {
  Node,
  Edge,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  addEdge,
  Connection,
  MarkerType,
  Panel,
} from 'reactflow';
import 'reactflow/dist/style.css';
import { Upload, Search, Download, X, Database, Table, BarChart3 } from 'lucide-react';
import { Badge } from '@/app/components/ui/badge';

interface TableInfo {
  name: string;
  fieldCount: number;
}

interface DataFlow {
  id: string;
  sourceSystem: string;
  targetSystem: string;
  tables: TableInfo[];
}

// 模拟初始数据流转关系
const initialFlows: DataFlow[] = [
  { 
    id: '1', 
    sourceSystem: 'CRM系统', 
    targetSystem: '数据仓库', 
    tables: [
      { name: '客户信息表', fieldCount: 15 },
      { name: '订单表', fieldCount: 12 },
      { name: '联系人表', fieldCount: 8 }
    ] 
  },
  { 
    id: '2', 
    sourceSystem: '数据仓库', 
    targetSystem: 'BI系统', 
    tables: [
      { name: '汇总表', fieldCount: 20 },
      { name: '维度表', fieldCount: 10 }
    ] 
  },
  { 
    id: '3', 
    sourceSystem: 'ERP系统', 
    targetSystem: '数据仓库', 
    tables: [
      { name: '产品表', fieldCount: 18 },
      { name: '库存表', fieldCount: 10 },
      { name: '供应商表', fieldCount: 12 }
    ] 
  },
  { 
    id: '4', 
    sourceSystem: 'CRM系统', 
    targetSystem: '营销系统', 
    tables: [
      { name: '客户标签表', fieldCount: 8 },
      { name: '活动响应表', fieldCount: 14 }
    ] 
  },
  { 
    id: '5', 
    sourceSystem: '营销系统', 
    targetSystem: '数据仓库', 
    tables: [
      { name: '营销活动表', fieldCount: 16 },
      { name: '转化数据表', fieldCount: 9 }
    ] 
  },
  { 
    id: '6', 
    sourceSystem: 'BI系统', 
    targetSystem: '报表系统', 
    tables: [
      { name: '分析结果表', fieldCount: 25 }
    ] 
  },
];

// 生成节点和边
function generateNodesAndEdges(flows: DataFlow[], activeSystems: string[], activeTables: string[]) {
  // 过滤流转关系
  let filteredFlows = flows;
  
  if (activeSystems.length > 0) {
    filteredFlows = filteredFlows.filter(
      flow => activeSystems.includes(flow.sourceSystem) || activeSystems.includes(flow.targetSystem)
    );
  }
  
  if (activeTables.length > 0) {
    filteredFlows = filteredFlows.filter(
      flow => flow.tables.some(table => activeTables.includes(table.name))
    );
  }

  // 提取所有唯一的系统
  const systemsSet = new Set<string>();
  filteredFlows.forEach(flow => {
    systemsSet.add(flow.sourceSystem);
    systemsSet.add(flow.targetSystem);
  });
  const systems = Array.from(systemsSet);

  // 创建节点
  const nodes: Node[] = systems.map((system, index) => {
    const angle = (index / systems.length) * 2 * Math.PI;
    const radius = 250;
    const x = 400 + radius * Math.cos(angle);
    const y = 300 + radius * Math.sin(angle);

    return {
      id: system,
      type: 'default',
      position: { x, y },
      data: { 
        label: (
          <div className="flex flex-col items-center gap-1">
            <Database className="w-5 h-5 text-[#B8123E]" />
            <div className="font-semibold text-sm">{system}</div>
          </div>
        )
      },
      style: {
        background: '#fff',
        border: '2px solid #B8123E',
        borderRadius: '8px',
        padding: '12px 16px',
        minWidth: '120px',
      },
    };
  });

  // 创建边 - 移除label
  const edges: Edge[] = filteredFlows.map(flow => ({
    id: flow.id,
    source: flow.sourceSystem,
    target: flow.targetSystem,
    type: 'smoothstep',
    animated: true,
    style: { stroke: '#B8123E', strokeWidth: 2 },
    markerEnd: {
      type: MarkerType.ArrowClosed,
      color: '#B8123E',
      width: 20,
      height: 20,
    },
  }));

  return { nodes, edges, filteredFlows };
}

export function MapView() {
  const [flows, setFlows] = useState<DataFlow[]>(initialFlows);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeSystems, setActiveSystems] = useState<string[]>([]);
  const [activeTables, setActiveTables] = useState<string[]>([]);
  const [selectedEdge, setSelectedEdge] = useState<DataFlow | null>(null);
  const [selectedNode, setSelectedNode] = useState<string | null>(null);
  const [uploadModalOpen, setUploadModalOpen] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [searchByTable, setSearchByTable] = useState(true);
  const [searchBySystem, setSearchBySystem] = useState(true);

  // 计算统计数据
  const statistics = useMemo(() => {
    const allTables = new Set<string>();
    let totalFields = 0;
    const relationCount = flows.length;

    flows.forEach(flow => {
      flow.tables.forEach(table => {
        allTables.add(table.name);
        totalFields += table.fieldCount;
      });
    });

    return {
      tableCount: allTables.size,
      fieldCount: totalFields,
      relationCount,
    };
  }, [flows]);

  const { nodes: initialNodes, edges: initialEdges, filteredFlows } = useMemo(
    () => generateNodesAndEdges(flows, activeSystems, activeTables),
    [flows, activeSystems, activeTables]
  );

  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  // 关键修复：当 initialNodes 或 initialEdges 变化时，更新节点和边
  useEffect(() => {
    setNodes(initialNodes);
    setEdges(initialEdges);
  }, [initialNodes, initialEdges, setNodes, setEdges]);

  const onConnect = useCallback(
    (params: Connection) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  );

  const handleEdgeClick = useCallback((_: React.MouseEvent, edge: Edge) => {
    const flow = flows.find(f => f.id === edge.id);
    if (flow) {
      setSelectedEdge(flow);
      setSelectedNode(null);
    }
  }, [flows]);

  const handleNodeClick = useCallback((_: React.MouseEvent, node: Node) => {
    setSelectedNode(node.id);
    setSelectedEdge(null);
  }, []);

  // 辅助函数：获取系统Business Owner
  const getSystemOwner = (systemName: string): string => {
    const ownerMap: Record<string, string> = {
      'CRM系统': '客户管理部',
      '数据仓库': '技术部',
      'BI系统': '数据分析部',
      'ERP系统': '财务部',
      '营销系统': '市场部',
      '报表系统': '运营部',
      '保单系统': '营运部',
      '理赔系统': '理赔部',
      '财务系统': '财务部',
    };
    return ownerMap[systemName] || '未知';
  };

  // 辅助函数：获取系统SNP
  const getSystemSNP = (systemName: string): string => {
    const snpMap: Record<string, string> = {
      'CRM系统': 'SNP-CRM-001',
      '数据仓库': 'SNP-DW-002',
      'BI系统': 'SNP-BI-003',
      'ERP系统': 'SNP-ERP-004',
      '营销系统': 'SNP-MKT-005',
      '报表系统': 'SNP-RPT-006',
      '保单系统': 'SNP-POL-007',
      '理赔系统': 'SNP-CLM-008',
      '财务系统': 'SNP-FIN-009',
    };
    return snpMap[systemName] || 'SNP-UNKNOWN';
  };

  // 计算选中节点的相关信息
  const selectedNodeInfo = useMemo(() => {
    if (!selectedNode) return null;

    // 获取该系统的所有表
    const systemTables = new Set<string>();
    const inboundFlows: DataFlow[] = [];
    const outboundFlows: DataFlow[] = [];

    flows.forEach(flow => {
      if (flow.sourceSystem === selectedNode) {
        outboundFlows.push(flow);
        flow.tables.forEach(t => systemTables.add(t.name));
      }
      if (flow.targetSystem === selectedNode) {
        inboundFlows.push(flow);
        flow.tables.forEach(t => systemTables.add(t.name));
      }
    });

    // 获取所有表的详细信息
    const tablesWithDetails: TableInfo[] = [];
    flows.forEach(flow => {
      if (flow.sourceSystem === selectedNode || flow.targetSystem === selectedNode) {
        flow.tables.forEach(table => {
          if (!tablesWithDetails.find(t => t.name === table.name)) {
            tablesWithDetails.push(table);
          }
        });
      }
    });

    // 模拟系统的详细信息
    const systemInfo = {
      systemName: selectedNode,
      systemCnName: selectedNode, // 中文名称与系统名称相同
      businessOwner: getSystemOwner(selectedNode),
      snp: getSystemSNP(selectedNode),
    };

    return {
      ...systemInfo,
      tables: tablesWithDetails,
      inboundFlows,
      outboundFlows,
    };
  }, [selectedNode, flows]);

  // 导出系统的上下游流转关系
  const handleExportSystemFlows = () => {
    if (!selectedNodeInfo) return;
    
    const header = '流向,系统名称,表名,字段数量\n';
    let csvContent = header;
    
    // 上游系统
    selectedNodeInfo.inboundFlows.forEach(flow => {
      flow.tables.forEach(table => {
        csvContent += `上游,${flow.sourceSystem},${table.name},${table.fieldCount}\n`;
      });
    });
    
    // 下游系统
    selectedNodeInfo.outboundFlows.forEach(flow => {
      flow.tables.forEach(table => {
        csvContent += `下游,${flow.targetSystem},${table.name},${table.fieldCount}\n`;
      });
    });
    
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `${selectedNodeInfo.systemName}_流转关系_${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
  };

  const handleExport = () => {
    // 导出为 CSV
    const header = '源系统,目标系统,表名\n';
    const csvContent = flows.map(flow => 
      `${flow.sourceSystem},${flow.targetSystem},"${flow.tables.map(t => `${t.name}:${t.fieldCount}`).join(';')}"`
    ).join('\n');
    
    const blob = new Blob([header + csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `数据流转关系_${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
  };

  const handleSearch = () => {
    const terms = searchTerm.split(/[,，;；\\s]+/).filter(t => t.trim());
    
    // 根据勾选框决定搜索范围
    const systems: string[] = [];
    const tables: string[] = [];
    
    terms.forEach(term => {
      const trimmedTerm = term.trim();
      
      // 精确匹配和模糊匹配
      if (searchBySystem) {
        if (allSystems.includes(trimmedTerm)) {
          systems.push(trimmedTerm);
        } else {
          const matchedSystems = allSystems.filter(s => s.includes(trimmedTerm));
          systems.push(...matchedSystems);
        }
      }
      
      if (searchByTable) {
        if (allTables.includes(trimmedTerm)) {
          tables.push(trimmedTerm);
        } else {
          const matchedTables = allTables.filter(t => t.includes(trimmedTerm));
          tables.push(...matchedTables);
        }
      }
    });
    
    setActiveSystems([...new Set(systems)]);
    setActiveTables([...new Set(tables)]);
  };

  const clearSearch = () => {
    setSearchTerm('');
    setActiveSystems([]);
    setActiveTables([]);
  };

  const removeSystem = (system: string) => {
    setActiveSystems(activeSystems.filter(s => s !== system));
  };

  const removeTable = (table: string) => {
    setActiveTables(activeTables.filter(t => t !== table));
  };

  // 获取所有系统和表的列表用于搜索
  const allSystems = Array.from(new Set(flows.flatMap(f => [f.sourceSystem, f.targetSystem])));
  const allTables = Array.from(new Set(flows.flatMap(f => f.tables.map(t => t.name))));

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200 p-6">
        <div className="flex items-center justify-between">
          {/* 统计指标 - 左侧 */}
          <div className="flex gap-3">
            <div className="bg-gradient-to-br from-[#B8123E] to-[#9a0f32] rounded-lg p-1.5 text-white min-w-[140px]">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs opacity-90">表数量</div>
                  <div className="text-xl font-bold">{statistics.tableCount}</div>
                </div>
                <Table className="w-6 h-6 opacity-80" />
              </div>
            </div>
            <div className="bg-gradient-to-br from-[#B8123E] to-[#9a0f32] rounded-lg p-1.5 text-white min-w-[140px]">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs opacity-90">字段数量</div>
                  <div className="text-xl font-bold">{statistics.fieldCount}</div>
                </div>
                <BarChart3 className="w-6 h-6 opacity-80" />
              </div>
            </div>
            <div className="bg-gradient-to-br from-[#B8123E] to-[#9a0f32] rounded-lg p-1.5 text-white min-w-[140px]">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs opacity-90">流转关系数量</div>
                  <div className="text-xl font-bold">{statistics.relationCount}</div>
                </div>
                <Database className="w-6 h-6 opacity-80" />
              </div>
            </div>
          </div>

          {/* 操作按钮 - 右侧 */}
          <div className="flex gap-3">
            <button
              onClick={() => setShowSearch(!showSearch)}
              className="flex items-center gap-2 px-4 py-2 bg-white border-2 border-[#B8123E] text-[#B8123E] rounded-lg hover:bg-[#B8123E] hover:text-white transition-colors"
            >
              <Search className="w-4 h-4" />
              搜索
            </button>
            <button
              onClick={handleExport}
              className="flex items-center gap-2 px-4 py-2 bg-white border-2 border-[#B8123E] text-[#B8123E] rounded-lg hover:bg-[#B8123E] hover:text-white transition-colors"
            >
              <Download className="w-4 h-4" />
              导出
            </button>
            <button
              onClick={() => setUploadModalOpen(true)}
              className="flex items-center gap-2 px-4 py-2 bg-white border-2 border-[#B8123E] text-[#B8123E] rounded-lg hover:bg-[#B8123E] hover:text-white transition-colors"
            >
              <Upload className="w-4 h-4" />
              导入
            </button>
          </div>
        </div>

        {/* 搜索栏 */}
        {showSearch && (
          <div className="mt-4 p-4 bg-gray-50 rounded-lg border border-gray-200">
            <div className="flex gap-3">
              {/* 搜索输入框 */}
              <div className="flex-1">
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="输入系统名或表名，多个用逗号分隔..."
                  className="w-full px-4 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#B8123E] focus:border-transparent"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      handleSearch();
                    }
                  }}
                />
                <p className="text-xs text-gray-500 mt-1">支持多个搜索词，用逗号分隔</p>
                {/* 搜索选项勾选框 */}
                <div className="flex items-center gap-4 mt-2">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={searchByTable}
                      onChange={(e) => setSearchByTable(e.target.checked)}
                      className="w-4 h-4 text-[#B8123E] border-gray-300 rounded focus:ring-[#B8123E]"
                    />
                    <span className="text-sm text-gray-700">搜表</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={searchBySystem}
                      onChange={(e) => setSearchBySystem(e.target.checked)}
                      className="w-4 h-4 text-[#B8123E] border-gray-300 rounded focus:ring-[#B8123E]"
                    />
                    <span className="text-sm text-gray-700">搜系统</span>
                  </label>
                </div>
              </div>

              {/* 查询和清除按钮 */}
              <div className="flex items-start gap-2">
                <button
                  onClick={handleSearch}
                  className="flex items-center justify-center gap-2 px-6 py-2 text-sm bg-[#B8123E] text-white rounded-lg hover:bg-[#9a0f32] transition-colors whitespace-nowrap"
                >
                  <Search className="w-4 h-4" />
                  查询
                </button>
                {(activeSystems.length > 0 || activeTables.length > 0) && (
                  <button
                    onClick={clearSearch}
                    className="p-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors"
                    title="清除搜索"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>

            {/* 当前筛选标签 */}
            {(activeSystems.length > 0 || activeTables.length > 0) && (
              <div className="mt-3 space-y-2">
                {activeSystems.length > 0 && (
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-sm text-gray-600">系统:</span>
                    {activeSystems.map(system => (
                      <Badge key={system} variant="outline" className="bg-blue-50 text-blue-700 border-blue-300">
                        {system}
                        <button
                          onClick={() => removeSystem(system)}
                          className="ml-1 hover:text-blue-900"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </Badge>
                    ))}
                  </div>
                )}
                {activeTables.length > 0 && (
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-sm text-gray-600">表:</span>
                    {activeTables.map(table => (
                      <Badge key={table} variant="outline" className="bg-green-50 text-green-700 border-green-300">
                        {table}
                        <button
                          onClick={() => removeTable(table)}
                          className="ml-1 hover:text-green-900"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </Badge>
                    ))}
                  </div>
                )}
                <p className="text-sm text-gray-600">
                  找到 {filteredFlows.length} 条流转关系
                </p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* ReactFlow 画布 */}
      <div className="flex-1 relative">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          onEdgeClick={handleEdgeClick}
          onNodeClick={handleNodeClick}
          fitView
          className="bg-gray-50"
        >
          <Background color="#e5e7eb" gap={16} />
          <Controls className="bg-white border border-gray-300 rounded-lg shadow" />
          <Panel position="top-left" className="bg-white p-4 rounded-lg shadow-lg border border-gray-200">
            <div className="text-sm">
              <div className="font-semibold text-gray-800 mb-2">图例</div>
              <div className="flex items-center gap-2 mb-2">
                <div className="w-4 h-4 border-2 border-[#B8123E] rounded"></div>
                <span className="text-gray-600">系统节点</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-8 h-0.5 bg-[#B8123E]"></div>
                <span className="text-gray-600">数据流向</span>
              </div>
            </div>
          </Panel>
        </ReactFlow>
      </div>

      {/* 流转详情侧边栏 */}
      {selectedEdge && (
        <div className="fixed right-0 top-0 h-full w-96 bg-white shadow-2xl border-l border-gray-200 z-50 overflow-y-auto">
          <div className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900">流转详情</h2>
              <button
                onClick={() => setSelectedEdge(null)}
                className="p-1 hover:bg-gray-100 rounded"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <p className="text-sm text-gray-600">源系统</p>
                <p className="font-semibold text-gray-900">{selectedEdge.sourceSystem}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">目标系统</p>
                <p className="font-semibold text-gray-900">{selectedEdge.targetSystem}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-2">涉及表 ({selectedEdge.tables.length})</p>
                <div className="space-y-2">
                  {selectedEdge.tables.map((table, index) => (
                    <div key={index} className="bg-gray-50 rounded-lg border-l-4 border-[#B8123E]">
                      <div className="p-3 ml-2">
                        <p className="font-medium text-gray-900">{table.name}</p>
                        <p className="text-sm text-gray-600">{table.fieldCount} 个字段</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 节点详情侧边栏 */}
      {selectedNodeInfo && (
        <div className="fixed right-0 top-0 h-full w-96 bg-white shadow-2xl border-l border-gray-200 z-50 overflow-y-auto">
          <div className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900">系统详情</h2>
              <button
                onClick={() => setSelectedNode(null)}
                className="p-1 hover:bg-gray-100 rounded"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-4">
              {/* 导出按钮放在最上面 */}
              <div>
                <button
                  onClick={handleExportSystemFlows}
                  className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-white border-2 border-[#B8123E] text-[#B8123E] rounded-lg hover:bg-[#B8123E] hover:text-white transition-colors"
                >
                  <Download className="w-4 h-4" />
                  导出流转关系
                </button>
              </div>

              {/* 系统名称和系统中文名称放一排 */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-600">系统名称</p>
                  <p className="font-semibold text-gray-900">{selectedNodeInfo.systemName}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">系统中文名称</p>
                  <p className="font-semibold text-gray-900">{selectedNodeInfo.systemCnName}</p>
                </div>
              </div>

              {/* Business Owner和SNP放一排 */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-600">Business Owner</p>
                  <p className="font-semibold text-gray-900">{selectedNodeInfo.businessOwner}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">SNP</p>
                  <p className="font-semibold text-gray-900">{selectedNodeInfo.snp}</p>
                </div>
              </div>

              <div>
                <p className="text-sm text-gray-600 mb-2">相关表 ({selectedNodeInfo.tables.length})</p>
                <div className="space-y-2 max-h-96 overflow-y-auto">
                  {selectedNodeInfo.tables.map((table, index) => (
                    <div key={index} className="bg-gray-50 rounded-lg border-l-4 border-[#B8123E]">
                      <div className="p-3 ml-2 hover:bg-gray-100 cursor-pointer">
                        <p className="font-medium text-gray-900">{table.name}</p>
                        <p className="text-sm text-gray-600">{table.fieldCount} 个字段</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-2">上游系统</p>
                <div className="space-y-1">
                  {selectedNodeInfo.inboundFlows.map((flow, index) => (
                    <div key={index} className="flex items-center gap-2 p-2 bg-blue-50 rounded-lg border-l-3 border-blue-500">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      <p className="text-sm text-gray-700">{flow.sourceSystem}</p>
                    </div>
                  ))}
                  {selectedNodeInfo.inboundFlows.length === 0 && (
                    <p className="text-sm text-gray-400">无</p>
                  )}
                </div>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-2">下游系统</p>
                <div className="space-y-1">
                  {selectedNodeInfo.outboundFlows.map((flow, index) => (
                    <div key={index} className="flex items-center gap-2 p-2 bg-green-50 rounded-lg border-l-3 border-green-500">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <p className="text-sm text-gray-700">{flow.targetSystem}</p>
                    </div>
                  ))}
                  {selectedNodeInfo.outboundFlows.length === 0 && (
                    <p className="text-sm text-gray-400">无</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}