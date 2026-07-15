import React from "react";

interface DashboardProps {
  data: {
    metrics: {
      grossRevenue: number;
      totalOrders: number;
      averageOrderValue: number;
    };
    charts: {
      hourlyTrends: Array<{ hour: string; orderCount: number; revenue: number }>;
      topSellingItems: Array<{ name: string; unitsSold: number; totalRevenue: number }>;
      tableUtilization: Array<{ tableNumber: string; sessionCount: number; revenueGenerated: number }>;
      paymentMethodsDistribution: Array<{ method: string; count: number; value: number }>;
      orderFulfillmentStatus: Array<{ status: string; count: number }>;
    };
    tableLedger: any[];
  };
}

export default function Dashboard({ data }: DashboardProps) {
  const maxVolumeItem = Math.max(...data.charts.topSellingItems.map((i) => i.unitsSold), 1);
  const maxTableRevenue = Math.max(...data.charts.tableUtilization.map((t) => t.revenueGenerated), 1);
  const maxHourlyOrders = Math.max(...data.charts.hourlyTrends.map((h) => h.orderCount), 1);
  const totalPaymentVolume = data.charts.paymentMethodsDistribution.reduce((acc, curr) => acc + curr.value, 0) || 1;

  return (
    <div className="space-y-8 selection:bg-indigo-600 selection:text-white">
      {/* 1. Snapshot Performance Metric Highlights */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm space-y-1">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Gross Revenue</span>
          <div className="text-2xl font-black text-indigo-600 font-mono">
            IDR {data.metrics.grossRevenue.toLocaleString("id-ID")}
          </div>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm space-y-1">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Total Volumes</span>
          <div className="text-2xl font-black text-indigo-600 font-mono">
            {data.metrics.totalOrders} Completed
          </div>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm space-y-1">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Average Ticket</span>
          <div className="text-2xl font-black text-blue-600 font-mono">
            IDR {Math.round(data.metrics.averageOrderValue).toLocaleString("id-ID")}
          </div>
        </div>
      </div>

      {/* 2. Visual Aggregations Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Metric 1: Top Selling Menu Products */}
        <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-widest text-slate-800 border-b border-slate-100 pb-2">Top Menu Performers</h3>
          <div className="space-y-4">
            {data.charts.topSellingItems.map((item, idx) => {
              const percentageWidth = Math.min((item.unitsSold / maxVolumeItem) * 100, 100);
              return (
                <div key={idx} className="space-y-1.5">
                  <div className="flex justify-between text-xs font-medium text-slate-700">
                    <span className="truncate max-w-[200px] font-semibold text-slate-800">{item.name}</span>
                    <span className="font-mono text-slate-400 text-[11px]">{item.unitsSold} units • IDR {item.totalRevenue.toLocaleString("id-ID")}</span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-indigo-600 rounded-full" style={{ width: `${percentageWidth}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Metric 2: Table Yield Rankings */}
        <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-widest text-slate-800 border-b border-slate-100 pb-2">Table Performance</h3>
          <div className="space-y-4">
            {data.charts.tableUtilization.slice(0, 5).map((table, idx) => {
              const relativeWidth = Math.min((table.revenueGenerated / maxTableRevenue) * 100, 100);
              return (
                <div key={idx} className="space-y-1.5">
                  <div className="flex justify-between text-xs font-medium text-slate-700">
                    <span className="font-bold text-slate-800">{table.tableNumber}</span>
                    <span className="font-mono text-blue-600 text-[11px]">IDR {table.revenueGenerated.toLocaleString("id-ID")}</span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-blue-500 rounded-full" style={{ width: `${relativeWidth}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Metric 3: Hourly Order Load Concentration */}
        <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-widest text-slate-800 border-b border-slate-100 pb-2">Hourly Throughput</h3>
          <div className="flex items-end justify-between gap-3 h-32 pt-4 border-b border-slate-100">
            {data.charts.hourlyTrends.slice(-8).map((trend, idx) => {
              const barHeight = Math.max(Math.min((trend.orderCount / maxHourlyOrders) * 100, 100), 8);
              return (
                <div key={idx} className="flex-1 flex flex-col items-center gap-2 h-full justify-end group">
                  <div className="w-full bg-slate-100 hover:bg-indigo-600 group-hover:bg-indigo-600 transition-colors rounded-t" style={{ height: `${barHeight}%` }} title={`${trend.orderCount} orders`} />
                  <span className="text-[9px] font-mono text-slate-400 tracking-tighter mb-1">{trend.hour}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Metric 4 & 5: Distribution & Pipelines */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-4">
            <h4 className="text-[10px] font-bold uppercase tracking-widest text-slate-400 border-b border-slate-100 pb-1">Channels Mix</h4>
            <div className="space-y-3">
              {data.charts.paymentMethodsDistribution.map((pay, idx) => {
                const ratio = Math.round((pay.value / totalPaymentVolume) * 100);
                return (
                  <div key={idx} className="text-xs flex flex-col space-y-0.5">
                    <div className="flex justify-between text-slate-600 font-mono text-[11px]">
                      <span className="font-medium">{pay.method.replace("_VA", "")}</span>
                      <span className="font-bold text-indigo-600">{ratio}%</span>
                    </div>
                    <span className="text-[9px] text-slate-400 font-mono">({pay.count} settled)</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-4">
            <h4 className="text-[10px] font-bold uppercase tracking-widest text-slate-400 border-b border-slate-100 pb-1">Pipelines Status</h4>
            <div className="space-y-2">
              {data.charts.orderFulfillmentStatus.map((flow, idx) => (
                <div key={idx} className="flex justify-between items-center text-xs px-3 py-2 rounded-lg bg-slate-50 border border-slate-100">
                  <span className="uppercase tracking-widest font-mono text-[10px] font-bold text-slate-500">{flow.status}</span>
                  <span className="font-mono bg-indigo-50 border border-indigo-100 text-indigo-700 text-[10px] px-2 py-0.5 rounded-md font-bold">{flow.count}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>

      {/* 3. Operational Registry Table */}
      <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/40 flex justify-between items-center">
          <h3 className="text-xs font-bold uppercase tracking-widest text-slate-800">Operational Log Ledger</h3>
          <span className="text-[10px] font-mono text-slate-400">Last 8 Activity Cycles</span>
        </div>

        <div className="divide-y divide-slate-100">
          {data.tableLedger.map((order) => (
            <div key={order.id} className="p-6 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 hover:bg-slate-50/50 transition-colors">
              <div className="space-y-3 min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-3 text-[10px] font-mono">
                  <span className="bg-slate-900 text-white font-bold px-2 py-0.5 rounded text-[9px] tracking-wide uppercase">
                    {order.table?.tableNumber || `T-${order.tableId}`}
                  </span>
                  <span className="text-slate-300">|</span>
                  <span className="font-medium text-slate-400">#{order.externalId}</span>
                  <span className="text-slate-300">|</span>
                  <span className="text-slate-400">
                    {new Date(order.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>

                <div className="space-y-1.5 pl-1">
                  {order.orderItems?.map((item: any) => (
                    <div key={item.id} className="text-xs text-slate-700 flex items-baseline gap-2">
                      <span className="font-mono font-bold text-indigo-600 text-[11px] bg-indigo-50 px-1.5 py-0.5 rounded border border-indigo-100/40">
                        {item.quantity}x
                      </span>
                      <span className="font-medium text-slate-800">{item.menuItem?.name}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-6 w-full lg:w-auto justify-between lg:justify-end border-t lg:border-t-0 pt-4 lg:pt-0 border-slate-100">
                <div className="text-left lg:text-right space-y-0.5">
                  <span className="text-[9px] font-bold uppercase tracking-widest text-slate-400 block">Total Ticket</span>
                  <span className="text-sm font-black font-mono text-slate-900">
                    IDR {order.totalAmount.toLocaleString("id-ID")}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <span className={`text-[9px] font-bold uppercase font-mono tracking-wider px-2.5 py-1 rounded-md border ${
                    order.paymentStatus === "paid" 
                      ? "bg-emerald-50 text-emerald-700 border-emerald-200" 
                      : "bg-slate-50 text-slate-400 border-slate-200"
                  }`}>
                    {order.paymentStatus}
                  </span>
                  <span className={`text-[9px] font-bold uppercase font-mono tracking-wider px-2.5 py-1 rounded-md border ${
                    order.orderStatus === "completed"
                      ? "bg-indigo-600 text-white border-indigo-600"
                      : "bg-slate-100 text-slate-600 border-slate-200"
                  }`}>
                    {order.orderStatus}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}