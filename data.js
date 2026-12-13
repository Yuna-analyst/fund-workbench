// 基金分析工作台 - 数据层
// 数据源: 腾讯行情 + 东方财富公开API
// 自动生成于 2026-12-13 01:57:27
// 交易日数据, 仅供参考
window.fundData = {
  "updateTime": "2026-12-13 01:57 · 收市",
  "marketStatus": "closed",
  "dataSource": "腾讯行情 + 东方财富",
  "tradingDate": "2026-12-11",
  "indices": [
    {
      "name": "上证指数",
      "code": "000001",
      "value": 3629.1,
      "change": -23.61,
      "changePct": "-0.65%",
      "high": 3634.02,
      "low": 3604.43,
      "volume": 558403534.0,
      "amount": 851878480000.0
    },
    {
      "name": "深证成指",
      "code": "399001",
      "value": 10684.36,
      "change": -110.74,
      "changePct": "-1.03%",
      "high": 10741.99,
      "low": 10530.46,
      "volume": 613735966.0,
      "amount": 862334790000.0
    },
    {
      "name": "创业板指",
      "code": "399006",
      "value": 2316.96,
      "change": -22.35,
      "changePct": "-0.96%",
      "high": 2341.09,
      "low": 2262.48,
      "volume": 165702715.0,
      "amount": 388032170000.0
    },
    {
      "name": "科创50",
      "code": "000688",
      "value": 1347.97,
      "change": -39.17,
      "changePct": "-2.82%",
      "high": 1353.99,
      "low": 1327.82,
      "volume": 16921513.0,
      "amount": 134881270000.0
    },
    {
      "name": "沪深300",
      "code": "000300",
      "value": 3989.75,
      "change": -27.2,
      "changePct": "-0.68%",
      "high": 3995.91,
      "low": 3952.37,
      "volume": 227797541.0,
      "amount": 469911560000.0
    },
    {
      "name": "中证500",
      "code": "000905",
      "value": 6486.88,
      "change": -74.57,
      "changePct": "-1.14%",
      "high": 6515.1,
      "low": 6405.75,
      "volume": 179606650.0,
      "amount": 336650520000.0
    }
  ],
  "marketKPIs": {
    "totalAmount": {
      "val": "3.04万亿",
      "label": "成交额",
      "rawAmount": 3043688790000.0,
      "change": ""
    },
    "upDown": {
      "val": "2,029/1,985",
      "label": "涨/跌家数",
      "rawUp": 2029,
      "rawDown": 1985,
      "change": ""
    },
    "northFlow": {
      "val": "+0.00亿",
      "label": "北向资金",
      "northNet": 0.0,
      "shNet": 0.0,
      "szNet": 0.0,
      "southNet": 0,
      "available": true
    }
  },
  "capitalFlow": {
    "totalInflow": 5.99,
    "totalOutflow": 0,
    "netFlow": 5.99,
    "netFlowTrend": [
      1.2,
      2.4,
      3.59,
      4.79,
      5.99
    ],
    "northBound": {
      "net": 0.0,
      "shanghai": 0.0,
      "shenzhen": 0.0,
      "available": true
    },
    "southBound": {
      "net": 0
    },
    "margin": {
      "balance": 0,
      "change": 0,
      "available": false
    }
  },
  "sectorFlow": [
    {
      "name": "银行",
      "inflow": 2.44,
      "pct": 0.11
    },
    {
      "name": "煤炭",
      "inflow": 1.75,
      "pct": 0.43
    },
    {
      "name": "医疗",
      "inflow": 1.0,
      "pct": 0.3
    },
    {
      "name": "新能源车",
      "inflow": 0.32,
      "pct": 0.08
    },
    {
      "name": "家电",
      "inflow": 0.24,
      "pct": 1.76
    },
    {
      "name": "游戏",
      "inflow": 0.23,
      "pct": 0.76
    },
    {
      "name": "基建",
      "inflow": 0.01,
      "pct": 0.31
    },
    {
      "name": "医药",
      "inflow": 0.0,
      "pct": 0.0
    },
    {
      "name": "农业",
      "inflow": 0.0,
      "pct": 0.0
    },
    {
      "name": "食品",
      "inflow": 0.0,
      "pct": 0.0
    },
    {
      "name": "钢铁",
      "inflow": -0.11,
      "pct": -0.1
    },
    {
      "name": "新能源",
      "inflow": -0.18,
      "pct": -0.65
    },
    {
      "name": "地产",
      "inflow": -0.34,
      "pct": -0.46
    },
    {
      "name": "光伏",
      "inflow": -0.39,
      "pct": -1.23
    },
    {
      "name": "军工",
      "inflow": -0.48,
      "pct": -1.65
    },
    {
      "name": "传媒",
      "inflow": -0.51,
      "pct": -0.13
    },
    {
      "name": "创新药",
      "inflow": -1.01,
      "pct": -0.63
    },
    {
      "name": "券商",
      "inflow": -1.63,
      "pct": -0.86
    },
    {
      "name": "白酒",
      "inflow": -2.71,
      "pct": -0.62
    },
    {
      "name": "通信",
      "inflow": -5.75,
      "pct": -1.71
    }
  ],
  "sectors": [
    {
      "name": "家电",
      "code": "159996",
      "price": 1.446,
      "changePct": 1.76,
      "change": 0.025,
      "turnover": 0.8
    },
    {
      "name": "游戏",
      "code": "516010",
      "price": 0.926,
      "changePct": 0.76,
      "change": 0.007,
      "turnover": 0.77
    },
    {
      "name": "煤炭",
      "code": "515220",
      "price": 1.179,
      "changePct": 0.43,
      "change": 0.005,
      "turnover": 5.85
    },
    {
      "name": "基建",
      "code": "516950",
      "price": 0.956,
      "changePct": 0.31,
      "change": 0.003,
      "turnover": 0.05
    },
    {
      "name": "医疗",
      "code": "512170",
      "price": 0.339,
      "changePct": 0.3,
      "change": 0.001,
      "turnover": 3.33
    },
    {
      "name": "银行",
      "code": "512800",
      "price": 0.902,
      "changePct": 0.11,
      "change": 0.001,
      "turnover": 8.15
    },
    {
      "name": "新能源车",
      "code": "515030",
      "price": 1.211,
      "changePct": 0.08,
      "change": 0.001,
      "turnover": 1.08
    },
    {
      "name": "医药",
      "code": "512010",
      "price": 0.388,
      "changePct": 0.0,
      "change": 0.0,
      "turnover": 2.06
    },
    {
      "name": "农业",
      "code": "159825",
      "price": 0.73,
      "changePct": 0.0,
      "change": 0.0,
      "turnover": 0.49
    },
    {
      "name": "食品",
      "code": "515710",
      "price": 0.56,
      "changePct": 0.0,
      "change": 0.0,
      "turnover": 0.35
    },
    {
      "name": "钢铁",
      "code": "515210",
      "price": 1.009,
      "changePct": -0.1,
      "change": -0.001,
      "turnover": 0.36
    },
    {
      "name": "传媒",
      "code": "512980",
      "price": 0.759,
      "changePct": -0.13,
      "change": -0.001,
      "turnover": 1.7
    },
    {
      "name": "地产",
      "code": "512200",
      "price": 1.084,
      "changePct": -0.46,
      "change": -0.005,
      "turnover": 1.13
    },
    {
      "name": "白酒",
      "code": "512690",
      "price": 0.482,
      "changePct": -0.62,
      "change": -0.003,
      "turnover": 9.02
    },
    {
      "name": "创新药",
      "code": "159992",
      "price": 0.793,
      "changePct": -0.63,
      "change": -0.005,
      "turnover": 3.36
    },
    {
      "name": "新能源",
      "code": "516160",
      "price": 1.822,
      "changePct": -0.65,
      "change": -0.012,
      "turnover": 0.59
    },
    {
      "name": "券商",
      "code": "512000",
      "price": 0.462,
      "changePct": -0.86,
      "change": -0.004,
      "turnover": 5.44
    },
    {
      "name": "光伏",
      "code": "515790",
      "price": 0.644,
      "changePct": -1.23,
      "change": -0.008,
      "turnover": 1.3
    },
    {
      "name": "军工",
      "code": "512660",
      "price": 0.954,
      "changePct": -1.65,
      "change": -0.016,
      "turnover": 1.6
    },
    {
      "name": "通信",
      "code": "515880",
      "price": 0.402,
      "changePct": -1.71,
      "change": -0.007,
      "turnover": 19.16
    },
    {
      "name": "有色",
      "code": "512400",
      "price": 1.316,
      "changePct": -2.01,
      "change": -0.027,
      "turnover": 2.81
    },
    {
      "name": "5G",
      "code": "515050",
      "price": 0.619,
      "changePct": -2.21,
      "change": -0.014,
      "turnover": 5.55
    },
    {
      "name": "人工智能",
      "code": "515980",
      "price": 0.773,
      "changePct": -2.52,
      "change": -0.02,
      "turnover": 1.92
    },
    {
      "name": "云计算",
      "code": "516510",
      "price": 1.402,
      "changePct": -2.91,
      "change": -0.042,
      "turnover": 0.86
    },
    {
      "name": "电子",
      "code": "515260",
      "price": 0.615,
      "changePct": -3.0,
      "change": -0.019,
      "turnover": 0.37
    },
    {
      "name": "计算机",
      "code": "512720",
      "price": 0.99,
      "changePct": -3.13,
      "change": -0.032,
      "turnover": 0.18
    },
    {
      "name": "半导体",
      "code": "512480",
      "price": 0.807,
      "changePct": -3.35,
      "change": -0.028,
      "turnover": 11.83
    },
    {
      "name": "芯片",
      "code": "159995",
      "price": 0.877,
      "changePct": -3.73,
      "change": -0.034,
      "turnover": 6.56
    }
  ],
  "etfFlow": [
    {
      "name": "新能源ETF",
      "code": "516160",
      "price": 1.822,
      "changePct": -0.65,
      "amount": 0.59,
      "netFlow": -0.15
    },
    {
      "name": "医药ETF",
      "code": "512010",
      "price": 0.388,
      "changePct": 0.0,
      "amount": 2.06,
      "netFlow": -0.52
    },
    {
      "name": "券商ETF",
      "code": "512000",
      "price": 0.462,
      "changePct": -0.86,
      "amount": 5.44,
      "netFlow": -1.36
    },
    {
      "name": "沪深300ETF",
      "code": "159919",
      "price": 4.244,
      "changePct": -0.79,
      "amount": 7.14,
      "netFlow": -1.79
    },
    {
      "name": "沪深300ETF",
      "code": "510310",
      "price": 3.951,
      "changePct": -0.7,
      "amount": 9.1,
      "netFlow": -2.27
    },
    {
      "name": "半导体ETF",
      "code": "512480",
      "price": 0.807,
      "changePct": -3.35,
      "amount": 11.83,
      "netFlow": -2.96
    },
    {
      "name": "上证50ETF",
      "code": "510050",
      "price": 2.87,
      "changePct": -0.76,
      "amount": 21.45,
      "netFlow": -5.36
    },
    {
      "name": "中证500ETF",
      "code": "510500",
      "price": 6.533,
      "changePct": -1.02,
      "amount": 39.39,
      "netFlow": -9.85
    },
    {
      "name": "沪深300ETF",
      "code": "510300",
      "price": 4.067,
      "changePct": -0.64,
      "amount": 44.45,
      "netFlow": -11.11
    },
    {
      "name": "科创50ETF",
      "code": "588000",
      "price": 1.427,
      "changePct": -2.93,
      "amount": 102.63,
      "netFlow": -25.66
    }
  ],
  "nationalTeamETF": [
    {
      "name": "华泰柏瑞沪深300ETF",
      "code": "510300",
      "price": 4.067,
      "changePct": -0.64,
      "amount": 44.45,
      "share": "--",
      "shareChange": "--",
      "status": "正常"
    },
    {
      "name": "华夏上证50ETF",
      "code": "510050",
      "price": 2.87,
      "changePct": -0.76,
      "amount": 21.45,
      "share": "--",
      "shareChange": "--",
      "status": "正常"
    },
    {
      "name": "南方中证500ETF",
      "code": "510500",
      "price": 6.533,
      "changePct": -1.02,
      "amount": 39.39,
      "share": "--",
      "shareChange": "--",
      "status": "正常"
    },
    {
      "name": "嘉实沪深300ETF",
      "code": "159919",
      "price": 4.244,
      "changePct": -0.79,
      "amount": 7.14,
      "share": "--",
      "shareChange": "--",
      "status": "正常"
    },
    {
      "name": "易方达沪深300ETF",
      "code": "510310",
      "price": 3.951,
      "changePct": -0.7,
      "amount": 9.1,
      "share": "--",
      "shareChange": "--",
      "status": "正常"
    }
  ],
  "sectorCrowding": [
    {
      "name": "家电",
      "turnover": 0.8,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "游戏",
      "turnover": 0.77,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "煤炭",
      "turnover": 5.85,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "基建",
      "turnover": 0.05,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "医疗",
      "turnover": 3.33,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "银行",
      "turnover": 8.15,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "新能源车",
      "turnover": 1.08,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "医药",
      "turnover": 2.06,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "农业",
      "turnover": 0.49,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "食品",
      "turnover": 0.35,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "钢铁",
      "turnover": 0.36,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "传媒",
      "turnover": 1.7,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "地产",
      "turnover": 1.13,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "白酒",
      "turnover": 9.02,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "创新药",
      "turnover": 3.36,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "新能源",
      "turnover": 0.59,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "券商",
      "turnover": 5.44,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "光伏",
      "turnover": 1.3,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "军工",
      "turnover": 1.6,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "通信",
      "turnover": 19.16,
      "percentile": 55,
      "level": "中",
      "status": "适中"
    }
  ],
  "funds": [
    {
      "code": "671030",
      "name": "西部利得事件驱动股票A",
      "type": "股票型",
      "nav": 3.9417,
      "ret1w": -1.14,
      "ret1m": 1.85,
      "ret3m": -6.02,
      "ret6m": -11.96,
      "ret1y": -17.32,
      "ret2y": 2.52,
      "ret3y": 59.21
    },
    {
      "code": "580008",
      "name": "东吴新产业精选股票A",
      "type": "股票型",
      "nav": 2.6485,
      "ret1w": -2.52,
      "ret1m": -3.65,
      "ret3m": -8.91,
      "ret6m": -36.76,
      "ret1y": -44.8,
      "ret2y": -31.93,
      "ret3y": -4.34
    },
    {
      "code": "540010",
      "name": "汇丰晋信科技先锋股票",
      "type": "股票型",
      "nav": 3.2984,
      "ret1w": -3.23,
      "ret1m": -5.53,
      "ret3m": -8.4,
      "ret6m": -43.71,
      "ret1y": -43.61,
      "ret2y": -7.65,
      "ret3y": 65.78
    },
    {
      "code": "540009",
      "name": "汇丰晋信消费红利股票",
      "type": "股票型",
      "nav": 0.8183,
      "ret1w": 1.05,
      "ret1m": 5.1,
      "ret3m": 8.33,
      "ret6m": 17.4,
      "ret1y": 22.52,
      "ret2y": 4.87,
      "ret3y": 5.92
    },
    {
      "code": "540008",
      "name": "汇丰晋信低碳先锋股票A",
      "type": "股票型",
      "nav": 1.7755,
      "ret1w": -0.01,
      "ret1m": 1.04,
      "ret3m": -12.3,
      "ret6m": -10.01,
      "ret1y": -27.7,
      "ret2y": -32.2,
      "ret3y": -29.23
    },
    {
      "code": "540007",
      "name": "汇丰晋信中小盘股票",
      "type": "股票型",
      "nav": 2.4921,
      "ret1w": 1.23,
      "ret1m": 4.69,
      "ret3m": -7.72,
      "ret6m": -7.39,
      "ret1y": -13.15,
      "ret2y": -27.2,
      "ret3y": -2.54
    },
    {
      "code": "540006",
      "name": "汇丰晋信大盘股票A",
      "type": "股票型",
      "nav": 5.2446,
      "ret1w": 0.17,
      "ret1m": 1.93,
      "ret3m": -2.46,
      "ret6m": -3.03,
      "ret1y": -0.89,
      "ret2y": -0.33,
      "ret3y": 23.89
    },
    {
      "code": "519975",
      "name": "长信量化中小盘股票A",
      "type": "股票型",
      "nav": 1.624,
      "ret1w": -0.55,
      "ret1m": 1.56,
      "ret3m": -5.14,
      "ret6m": -12.36,
      "ret1y": -17.98,
      "ret2y": -9.02,
      "ret3y": 17.51
    },
    {
      "code": "519965",
      "name": "长信量化多策略股票A",
      "type": "股票型",
      "nav": 1.1053,
      "ret1w": -0.92,
      "ret1m": -0.12,
      "ret3m": -4.12,
      "ret6m": -15.8,
      "ret1y": -18.22,
      "ret2y": -11.04,
      "ret3y": 4.14
    },
    {
      "code": "519935",
      "name": "长信创新驱动股票A",
      "type": "股票型",
      "nav": 2.433,
      "ret1w": -1.38,
      "ret1m": -2.29,
      "ret3m": -8.12,
      "ret6m": -26.32,
      "ret1y": -28.73,
      "ret2y": 5.64,
      "ret3y": 95.58
    },
    {
      "code": "519714",
      "name": "交银消费新驱动股票A",
      "type": "股票型",
      "nav": 1.234,
      "ret1w": 0.24,
      "ret1m": 4.14,
      "ret3m": 7.77,
      "ret6m": 13.52,
      "ret1y": 17.97,
      "ret2y": 1.31,
      "ret3y": -6.3
    },
    {
      "code": "519673",
      "name": "银河康乐股票A",
      "type": "股票型",
      "nav": 2.122,
      "ret1w": 0.24,
      "ret1m": 4.64,
      "ret3m": -7.66,
      "ret6m": -6.64,
      "ret1y": -2.79,
      "ret2y": -13.28,
      "ret3y": -5.48
    },
    {
      "code": "519606",
      "name": "国泰金鑫股票A",
      "type": "股票型",
      "nav": 1.3404,
      "ret1w": -3.12,
      "ret1m": -0.39,
      "ret3m": 5.86,
      "ret6m": -18.7,
      "ret1y": -51.56,
      "ret2y": -55.63,
      "ret3y": -32.67
    },
    {
      "code": "519193",
      "name": "万家消费成长A",
      "type": "股票型",
      "nav": 1.9584,
      "ret1w": 0.44,
      "ret1m": 3.37,
      "ret3m": 2.61,
      "ret6m": 2.58,
      "ret1y": 8.4,
      "ret2y": 0.32,
      "ret3y": -0.81
    },
    {
      "code": "501219",
      "name": "华夏智胜先锋股票(LOF)A",
      "type": "股票型",
      "nav": 1.4047,
      "ret1w": -0.55,
      "ret1m": 0.59,
      "ret3m": -3.73,
      "ret6m": -13.99,
      "ret1y": -17.54,
      "ret2y": -8.62,
      "ret3y": 13.93
    },
    {
      "code": "501201",
      "name": "红土创新科技创新股票(LOF)A",
      "type": "股票型",
      "nav": 1.3941,
      "ret1w": -2.68,
      "ret1m": -4.31,
      "ret3m": -9.87,
      "ret6m": -40.27,
      "ret1y": -51.34,
      "ret2y": -8.0,
      "ret3y": 32.73
    },
    {
      "code": "450009",
      "name": "国富中小盘股票A",
      "type": "股票型",
      "nav": 2.6385,
      "ret1w": -0.18,
      "ret1m": 3.05,
      "ret3m": 1.46,
      "ret6m": 3.87,
      "ret1y": 2.77,
      "ret2y": 0.62,
      "ret3y": 4.35
    },
    {
      "code": "399011",
      "name": "中海医疗保健主题股票A",
      "type": "股票型",
      "nav": 0.904,
      "ret1w": -1.2,
      "ret1m": -0.11,
      "ret3m": -4.24,
      "ret6m": -6.13,
      "ret1y": 5.85,
      "ret2y": -13.33,
      "ret3y": -18.12
    },
    {
      "code": "376510",
      "name": "摩根大盘蓝筹股票A",
      "type": "股票型",
      "nav": 2.5193,
      "ret1w": 0.42,
      "ret1m": 2.97,
      "ret3m": 5.99,
      "ret6m": 9.0,
      "ret1y": 10.44,
      "ret2y": 7.06,
      "ret3y": 14.61
    },
    {
      "code": "360001",
      "name": "光大量化股票A",
      "type": "股票型",
      "nav": 1.1837,
      "ret1w": -0.56,
      "ret1m": 0.64,
      "ret3m": -3.67,
      "ret6m": -9.16,
      "ret1y": -5.78,
      "ret2y": 1.08,
      "ret3y": 27.92
    },
    {
      "code": "970185",
      "name": "招商资管核心优势混合C",
      "type": "混合型",
      "nav": 0.967,
      "ret1w": -1.19,
      "ret1m": -0.34,
      "ret3m": -2.95,
      "ret6m": -21.76,
      "ret1y": -28.1,
      "ret2y": -16.44,
      "ret3y": 1.88
    },
    {
      "code": "970184",
      "name": "招商资管核心优势混合A",
      "type": "混合型",
      "nav": 1.0298,
      "ret1w": -1.18,
      "ret1m": -0.33,
      "ret3m": -2.92,
      "ret6m": -21.68,
      "ret1y": -27.96,
      "ret2y": -16.12,
      "ret3y": 2.69
    },
    {
      "code": "970121",
      "name": "兴证资管金麒麟恒睿致远一年持有期混合C",
      "type": "混合型",
      "nav": 1.0299,
      "ret1w": 0.18,
      "ret1m": 0.51,
      "ret3m": -1.37,
      "ret6m": -4.75,
      "ret1y": -6.67,
      "ret2y": -4.41,
      "ret3y": -0.22
    },
    {
      "code": "970119",
      "name": "兴证资管金麒麟恒睿致远一年持有期混合A",
      "type": "混合型",
      "nav": 1.006,
      "ret1w": 0.17,
      "ret1m": 0.51,
      "ret3m": -1.33,
      "ret6m": -4.62,
      "ret1y": -6.4,
      "ret2y": -3.84,
      "ret3y": 0.97
    },
    {
      "code": "970069",
      "name": "兴证资管金麒麟消费升级混合C",
      "type": "混合型",
      "nav": 0.7159,
      "ret1w": 0.59,
      "ret1m": 2.52,
      "ret3m": 0.68,
      "ret6m": 1.97,
      "ret1y": -1.31,
      "ret2y": -9.71,
      "ret3y": 0.21
    },
    {
      "code": "970067",
      "name": "兴证资管金麒麟消费升级混合A",
      "type": "混合型",
      "nav": 0.735,
      "ret1w": 0.59,
      "ret1m": 2.52,
      "ret3m": 0.71,
      "ret6m": 2.08,
      "ret1y": -1.06,
      "ret2y": -9.26,
      "ret3y": 1.21
    },
    {
      "code": "959991",
      "name": "兴证资管金麒麟领先优势一年持有期混合A",
      "type": "混合型",
      "nav": 1.9424,
      "ret1w": -1.14,
      "ret1m": -2.53,
      "ret3m": -4.91,
      "ret6m": -32.12,
      "ret1y": -36.61,
      "ret2y": -2.47,
      "ret3y": 67.67
    },
    {
      "code": "952099",
      "name": "国泰海通君得鑫两年持有混合C",
      "type": "混合型",
      "nav": 2.2466,
      "ret1w": -0.43,
      "ret1m": 0.94,
      "ret3m": -6.22,
      "ret6m": -6.82,
      "ret1y": -9.76,
      "ret2y": 4.85,
      "ret3y": 41.71
    },
    {
      "code": "952035",
      "name": "国泰海通君得诚混合",
      "type": "混合型",
      "nav": 0.6837,
      "ret1w": -0.31,
      "ret1m": 1.09,
      "ret3m": -7.76,
      "ret6m": -3.25,
      "ret1y": -14.58,
      "ret2y": -15.34,
      "ret3y": -6.36
    },
    {
      "code": "952004",
      "name": "国泰海通君得明混合A",
      "type": "混合型",
      "nav": 3.7689,
      "ret1w": -0.65,
      "ret1m": -0.18,
      "ret3m": -8.78,
      "ret6m": -4.78,
      "ret1y": -12.04,
      "ret2y": 22.18,
      "ret3y": 78.22
    },
    {
      "code": "881007",
      "name": "招商资管智远成长混合C",
      "type": "混合型",
      "nav": 0.4455,
      "ret1w": -1.57,
      "ret1m": -0.87,
      "ret3m": -1.74,
      "ret6m": -11.43,
      "ret1y": -18.84,
      "ret2y": -2.5,
      "ret3y": 19.21
    },
    {
      "code": "880007",
      "name": "招商资管智远成长混合A",
      "type": "混合型",
      "nav": 0.4545,
      "ret1w": -1.58,
      "ret1m": -0.87,
      "ret3m": -1.71,
      "ret6m": -11.35,
      "ret1y": -18.68,
      "ret2y": -2.11,
      "ret3y": 20.14
    },
    {
      "code": "770001",
      "name": "德邦优化A",
      "type": "混合型",
      "nav": 1.2569,
      "ret1w": -0.25,
      "ret1m": 0.3,
      "ret3m": 0.18,
      "ret6m": -2.06,
      "ret1y": -1.21,
      "ret2y": -2.47,
      "ret3y": -0.75
    },
    {
      "code": "762001",
      "name": "国金国鑫发起A",
      "type": "混合型",
      "nav": 1.0834,
      "ret1w": 0.5,
      "ret1m": 3.16,
      "ret3m": 2.08,
      "ret6m": -2.33,
      "ret1y": 0.8,
      "ret2y": -6.91,
      "ret3y": 2.9
    },
    {
      "code": "750005",
      "name": "安信平稳增长混合A",
      "type": "混合型",
      "nav": 1.1638,
      "ret1w": 0.33,
      "ret1m": 0.86,
      "ret3m": -0.04,
      "ret6m": -15.51,
      "ret1y": -24.21,
      "ret2y": -22.56,
      "ret3y": -19.33
    },
    {
      "code": "750001",
      "name": "安信灵活配置混合A",
      "type": "混合型",
      "nav": 2.6799,
      "ret1w": -0.62,
      "ret1m": -1.37,
      "ret3m": -3.44,
      "ret6m": -10.67,
      "ret1y": -12.64,
      "ret2y": -3.91,
      "ret3y": 21.52
    },
    {
      "code": "740001",
      "name": "长安宏观策略混合A",
      "type": "混合型",
      "nav": 2.165,
      "ret1w": -1.81,
      "ret1m": -2.65,
      "ret3m": -6.11,
      "ret6m": -34.67,
      "ret1y": -47.21,
      "ret2y": -8.03,
      "ret3y": 73.2
    },
    {
      "code": "730002",
      "name": "方正富邦红利精选混合A",
      "type": "混合型",
      "nav": 1.5942,
      "ret1w": 0.23,
      "ret1m": 0.64,
      "ret3m": 2.16,
      "ret6m": 5.11,
      "ret1y": 8.53,
      "ret2y": 9.12,
      "ret3y": 5.6
    },
    {
      "code": "730001",
      "name": "方正富邦创新动力混合A",
      "type": "混合型",
      "nav": 0.5002,
      "ret1w": -0.87,
      "ret1m": 0.08,
      "ret3m": -15.36,
      "ret6m": -17.82,
      "ret1y": -34.7,
      "ret2y": -10.36,
      "ret3y": -21.48
    },
    {
      "code": "720001",
      "name": "财通价值动量混合A",
      "type": "混合型",
      "nav": 8.559,
      "ret1w": -1.76,
      "ret1m": -5.15,
      "ret3m": -10.59,
      "ret6m": -42.11,
      "ret1y": -45.1,
      "ret2y": 6.59,
      "ret3y": 99.19
    },
    {
      "code": "970205",
      "name": "兴证资管金麒麟兴享增利六个月持有期债券C",
      "type": "债券型",
      "nav": 1.0432,
      "ret1w": -0.02,
      "ret1m": -0.05,
      "ret3m": -0.9,
      "ret6m": -2.19,
      "ret1y": -2.97,
      "ret2y": -1.21,
      "ret3y": 0.96
    },
    {
      "code": "970204",
      "name": "兴证资管金麒麟兴享增利六个月持有期债券A",
      "type": "债券型",
      "nav": 1.091,
      "ret1w": -0.03,
      "ret1m": -0.05,
      "ret3m": -0.88,
      "ret6m": -2.17,
      "ret1y": -2.88,
      "ret2y": -1.02,
      "ret3y": 1.56
    },
    {
      "code": "970182",
      "name": "招商资管招朝鑫中短债债券C",
      "type": "债券型",
      "nav": 1.0685,
      "ret1w": 0.0,
      "ret1m": 0.08,
      "ret3m": 0.09,
      "ret6m": 0.35,
      "ret1y": 0.65,
      "ret2y": 1.56,
      "ret3y": 2.52
    },
    {
      "code": "970170",
      "name": "兴证资管金麒麟悦享添利30天滚动持有债券C",
      "type": "债券型",
      "nav": 1.1029,
      "ret1w": 0.0,
      "ret1m": 0.05,
      "ret3m": 0.06,
      "ret6m": 0.34,
      "ret1y": 0.68,
      "ret2y": 1.53,
      "ret3y": 3.63
    },
    {
      "code": "970168",
      "name": "兴证资管金麒麟悦享添利30天滚动持有债券A",
      "type": "债券型",
      "nav": 1.1129,
      "ret1w": 0.0,
      "ret1m": 0.05,
      "ret3m": 0.07,
      "ret6m": 0.38,
      "ret1y": 0.77,
      "ret2y": 1.73,
      "ret3y": 4.05
    },
    {
      "code": "970166",
      "name": "招商资管增益添彩一个月持有期中短债债券C",
      "type": "债券型",
      "nav": 1.0803,
      "ret1w": 0.04,
      "ret1m": 0.11,
      "ret3m": 0.19,
      "ret6m": 0.38,
      "ret1y": 0.74,
      "ret2y": 1.55,
      "ret3y": 2.37
    },
    {
      "code": "970165",
      "name": "招商资管增益添彩一个月持有期中短债债券A",
      "type": "债券型",
      "nav": 1.0957,
      "ret1w": 0.04,
      "ret1m": 0.12,
      "ret3m": 0.21,
      "ret6m": 0.46,
      "ret1y": 0.88,
      "ret2y": 1.87,
      "ret3y": 3.03
    },
    {
      "code": "952320",
      "name": "国泰海通君得盈债券C",
      "type": "债券型",
      "nav": 0.9992,
      "ret1w": -0.26,
      "ret1m": 0.1,
      "ret3m": -1.41,
      "ret6m": -5.68,
      "ret1y": -7.04,
      "ret2y": -1.18,
      "ret3y": 2.78
    },
    {
      "code": "952024",
      "name": "国泰海通君得盛债券A",
      "type": "债券型",
      "nav": 1.1491,
      "ret1w": -0.23,
      "ret1m": 0.3,
      "ret3m": -1.92,
      "ret6m": -5.17,
      "ret1y": -7.17,
      "ret2y": -3.87,
      "ret3y": -2.31
    },
    {
      "code": "952020",
      "name": "国泰海通君得盈债券A",
      "type": "债券型",
      "nav": 1.0066,
      "ret1w": -0.26,
      "ret1m": 0.11,
      "ret3m": -1.37,
      "ret6m": -5.59,
      "ret1y": -6.86,
      "ret2y": -0.78,
      "ret3y": 3.6
    },
    {
      "code": "952001",
      "name": "国泰海通君得利短债A",
      "type": "债券型",
      "nav": 1.0448,
      "ret1w": 0.01,
      "ret1m": 0.08,
      "ret3m": -0.06,
      "ret6m": 0.22,
      "ret1y": 0.6,
      "ret2y": 1.58,
      "ret3y": 3.22
    },
    {
      "code": "890011",
      "name": "长江聚利债券型A",
      "type": "债券型",
      "nav": 1.0942,
      "ret1w": -0.29,
      "ret1m": -0.05,
      "ret3m": -0.89,
      "ret6m": -6.45,
      "ret1y": -8.84,
      "ret2y": -7.24,
      "ret3y": -1.64
    },
    {
      "code": "890005",
      "name": "长江尊利债券A",
      "type": "债券型",
      "nav": 1.2024,
      "ret1w": 0.04,
      "ret1m": 0.4,
      "ret3m": -0.06,
      "ret6m": -0.66,
      "ret1y": -1.42,
      "ret2y": 0.97,
      "ret3y": 8.58
    },
    {
      "code": "881013",
      "name": "招商资管智远增利债券C",
      "type": "债券型",
      "nav": 1.1185,
      "ret1w": -0.06,
      "ret1m": 0.14,
      "ret3m": -0.4,
      "ret6m": -1.39,
      "ret1y": -2.43,
      "ret2y": 0.68,
      "ret3y": 5.9
    },
    {
      "code": "881012",
      "name": "招商资管智远增利债券A",
      "type": "债券型",
      "nav": 1.19,
      "ret1w": -0.06,
      "ret1m": 0.15,
      "ret3m": -0.37,
      "ret6m": -1.29,
      "ret1y": -2.23,
      "ret2y": 1.09,
      "ret3y": 6.79
    },
    {
      "code": "539002",
      "name": "建信新兴市场混合(QDII)A",
      "type": "QDII",
      "nav": 1.683,
      "ret1w": -3.22,
      "ret1m": -10.24,
      "ret3m": -8.48,
      "ret6m": -30.74,
      "ret1y": -31.17,
      "ret2y": 14.1,
      "ret3y": 69.32
    },
    {
      "code": "519696",
      "name": "交银环球精选混合(QDII)A",
      "type": "QDII",
      "nav": 2.7492,
      "ret1w": -2.12,
      "ret1m": -3.86,
      "ret3m": -5.15,
      "ret6m": -7.34,
      "ret1y": -3.74,
      "ret2y": -1.71,
      "ret3y": 16.85
    },
    {
      "code": "519601",
      "name": "海富通中国海外混合",
      "type": "QDII",
      "nav": 1.6052,
      "ret1w": 1.1,
      "ret1m": 0.85,
      "ret3m": -3.43,
      "ret6m": -11.78,
      "ret1y": -19.81,
      "ret2y": -10.01,
      "ret3y": 12.91
    },
    {
      "code": "501312",
      "name": "华宝海外科技股票(QDII-LOF)A",
      "type": "QDII",
      "nav": 1.9929,
      "ret1w": -3.97,
      "ret1m": -7.2,
      "ret3m": -8.85,
      "ret6m": -15.18,
      "ret1y": -11.31,
      "ret2y": -4.58,
      "ret3y": 17.84
    },
    {
      "code": "501300",
      "name": "海富通全球收益债券人民币",
      "type": "QDII",
      "nav": 0.9262,
      "ret1w": 0.13,
      "ret1m": 0.77,
      "ret3m": 0.39,
      "ret6m": -0.25,
      "ret1y": -1.48,
      "ret2y": -5.04,
      "ret3y": -3.19
    },
    {
      "code": "501226",
      "name": "长城全球新能源车股票发起式(QDII)A",
      "type": "QDII",
      "nav": 2.0426,
      "ret1w": -2.67,
      "ret1m": -5.87,
      "ret3m": -10.12,
      "ret6m": -23.36,
      "ret1y": -25.07,
      "ret2y": 2.27,
      "ret3y": 37.59
    },
    {
      "code": "486002",
      "name": "工银全球精选股票(QDII)",
      "type": "QDII",
      "nav": 4.143,
      "ret1w": -2.08,
      "ret1m": -3.49,
      "ret3m": -6.12,
      "ret6m": -9.1,
      "ret1y": -7.65,
      "ret2y": -7.29,
      "ret3y": 2.91
    },
    {
      "code": "460010",
      "name": "华泰柏瑞亚洲领导企业混合",
      "type": "QDII",
      "nav": 0.775,
      "ret1w": 2.11,
      "ret1m": 0.78,
      "ret3m": -1.02,
      "ret6m": -17.99,
      "ret1y": -11.63,
      "ret2y": -30.12,
      "ret3y": -18.85
    },
    {
      "code": "457001",
      "name": "国富亚洲机会股票(QDII)A",
      "type": "QDII",
      "nav": 2.1281,
      "ret1w": 0.02,
      "ret1m": -6.51,
      "ret3m": -7.72,
      "ret6m": -26.75,
      "ret1y": -27.79,
      "ret2y": 19.11,
      "ret3y": 79.57
    },
    {
      "code": "378546",
      "name": "摩根全球天然资源混合(QDII)A",
      "type": "QDII",
      "nav": 1.415,
      "ret1w": -2.55,
      "ret1m": -1.72,
      "ret3m": -4.76,
      "ret6m": -12.89,
      "ret1y": -2.14,
      "ret2y": 8.74,
      "ret3y": 38.31
    },
    {
      "code": "378006",
      "name": "摩根全球新兴市场混合(QDII)A",
      "type": "QDII",
      "nav": 1.4834,
      "ret1w": -0.72,
      "ret1m": -2.88,
      "ret3m": -5.17,
      "ret6m": -16.42,
      "ret1y": -10.74,
      "ret2y": 3.57,
      "ret3y": 31.32
    },
    {
      "code": "377016",
      "name": "摩根亚太优势混合(QDII)A",
      "type": "QDII",
      "nav": 1.1349,
      "ret1w": 0.16,
      "ret1m": -2.62,
      "ret3m": -4.22,
      "ret6m": -15.04,
      "ret1y": -13.17,
      "ret2y": -2.6,
      "ret3y": 15.01
    },
    {
      "code": "320017",
      "name": "诺安全球收益不动产(QDII)A",
      "type": "QDII",
      "nav": 1.269,
      "ret1w": -1.55,
      "ret1m": -1.25,
      "ret3m": -2.83,
      "ret6m": 0.0,
      "ret1y": -4.44,
      "ret2y": 4.7,
      "ret3y": -8.99
    },
    {
      "code": "320013",
      "name": "诺安全球黄金(QDII-FOF)A",
      "type": "QDII",
      "nav": 1.77,
      "ret1w": -2.64,
      "ret1m": -0.78,
      "ret3m": -7.57,
      "ret6m": -14.78,
      "ret1y": -10.88,
      "ret2y": -16.51,
      "ret3y": 22.37
    },
    {
      "code": "270023",
      "name": "广发全球精选股票(QDII)人民币A",
      "type": "QDII",
      "nav": 4.9396,
      "ret1w": -2.01,
      "ret1m": -5.03,
      "ret3m": -7.6,
      "ret6m": -21.68,
      "ret1y": -22.11,
      "ret2y": 3.52,
      "ret3y": 24.11
    },
    {
      "code": "952303",
      "name": "国泰海通中债1-3年政金债C",
      "type": "指数型",
      "nav": 1.0153,
      "ret1w": 0.05,
      "ret1m": 0.19,
      "ret3m": 0.09,
      "ret6m": 0.72,
      "ret1y": 1.28,
      "ret2y": 2.63,
      "ret3y": 3.46
    },
    {
      "code": "952003",
      "name": "国泰海通中债1-3年政金债A",
      "type": "指数型",
      "nav": 1.003,
      "ret1w": 0.05,
      "ret1m": 0.19,
      "ret3m": 0.09,
      "ret6m": 0.74,
      "ret1y": 1.3,
      "ret2y": 2.69,
      "ret3y": 3.62
    },
    {
      "code": "740101",
      "name": "长安沪深300非周期A",
      "type": "指数型",
      "nav": 1.193,
      "ret1w": -0.67,
      "ret1m": -0.67,
      "ret3m": -2.93,
      "ret6m": -14.23,
      "ret1y": -20.94,
      "ret2y": -15.09,
      "ret3y": -3.09
    },
    {
      "code": "700002",
      "name": "平安深证300指数增强",
      "type": "指数型",
      "nav": 2.195,
      "ret1w": -0.95,
      "ret1m": -0.41,
      "ret3m": -5.63,
      "ret6m": -20.76,
      "ret1y": -25.29,
      "ret2y": -17.23,
      "ret3y": 2.09
    },
    {
      "code": "690008",
      "name": "民生中证内地资源主题指数A",
      "type": "指数型",
      "nav": 1.3767,
      "ret1w": -1.26,
      "ret1m": 1.84,
      "ret3m": -5.36,
      "ret6m": -17.06,
      "ret1y": -16.53,
      "ret2y": -9.24,
      "ret3y": 26.53
    },
    {
      "code": "673101",
      "name": "西部利得沪深300指数C",
      "type": "指数型",
      "nav": 1.814,
      "ret1w": -0.84,
      "ret1m": -0.41,
      "ret3m": -3.17,
      "ret6m": -14.24,
      "ret1y": -15.4,
      "ret2y": -6.83,
      "ret3y": 5.14
    },
    {
      "code": "673100",
      "name": "西部利得沪深300指数A",
      "type": "指数型",
      "nav": 1.868,
      "ret1w": -0.84,
      "ret1m": -0.41,
      "ret3m": -3.14,
      "ret6m": -14.15,
      "ret1y": -15.23,
      "ret2y": -6.45,
      "ret3y": 5.99
    },
    {
      "code": "660011",
      "name": "农银中证500指数A",
      "type": "指数型",
      "nav": 1.6918,
      "ret1w": -0.63,
      "ret1m": 1.19,
      "ret3m": -3.09,
      "ret6m": -13.63,
      "ret1y": -18.14,
      "ret2y": -7.22,
      "ret3y": 8.64
    },
    {
      "code": "660008",
      "name": "农银沪深300指数A",
      "type": "指数型",
      "nav": 1.5731,
      "ret1w": -0.68,
      "ret1m": -0.42,
      "ret3m": -2.04,
      "ret6m": -10.79,
      "ret1y": -14.13,
      "ret2y": -10.45,
      "ret3y": 2.83
    },
    {
      "code": "590007",
      "name": "中邮中证500指数增强A",
      "type": "指数型",
      "nav": 1.4419,
      "ret1w": -0.68,
      "ret1m": 1.83,
      "ret3m": -2.65,
      "ret6m": -7.14,
      "ret1y": -8.6,
      "ret2y": -1.14,
      "ret3y": 18.54
    },
    {
      "code": "585001",
      "name": "东吴中证新兴指数",
      "type": "指数型",
      "nav": 1.4564,
      "ret1w": -1.45,
      "ret1m": -2.11,
      "ret3m": -6.08,
      "ret6m": -24.3,
      "ret1y": -31.25,
      "ret2y": -18.45,
      "ret3y": 4.94
    },
    {
      "code": "540012",
      "name": "汇丰晋信恒生龙头指数A",
      "type": "指数型",
      "nav": 1.9864,
      "ret1w": 0.02,
      "ret1m": -0.46,
      "ret3m": -1.17,
      "ret6m": -6.68,
      "ret1y": -4.5,
      "ret2y": -9.06,
      "ret3y": 4.29
    },
    {
      "code": "539003",
      "name": "建信富时100指数(QDII)A人民币",
      "type": "指数型",
      "nav": 1.4776,
      "ret1w": -0.63,
      "ret1m": -0.13,
      "ret3m": -1.23,
      "ret6m": -1.6,
      "ret1y": 2.63,
      "ret2y": 6.12,
      "ret3y": 27.02
    },
    {
      "code": "539001",
      "name": "建信纳斯达克100指数(QDII)A人民币",
      "type": "指数型",
      "nav": 3.0389,
      "ret1w": -3.09,
      "ret1m": -5.59,
      "ret3m": -5.89,
      "ret6m": -10.74,
      "ret1y": -9.22,
      "ret2y": -4.3,
      "ret3y": 10.93
    },
    {
      "code": "530018",
      "name": "建信深证100指数增强",
      "type": "指数型",
      "nav": 2.1437,
      "ret1w": -0.73,
      "ret1m": -0.62,
      "ret3m": -5.59,
      "ret6m": -21.03,
      "ret1y": -27.3,
      "ret2y": -18.61,
      "ret3y": 0.22
    },
    {
      "code": "970195",
      "name": "兴证资管金麒麟3个月(FOF)C",
      "type": "XZZGJQL3GYFOFC",
      "nav": 0.9447,
      "ret1w": -0.47,
      "ret1m": -1.69,
      "ret3m": -2.81,
      "ret6m": -20.24,
      "ret1y": -26.23,
      "ret2y": -14.58,
      "ret3y": 6.72
    },
    {
      "code": "970194",
      "name": "兴证资管金麒麟3个月(FOF)A",
      "type": "XZZGJQL3GYFOFA",
      "nav": 0.9483,
      "ret1w": -0.47,
      "ret1m": -1.68,
      "ret3m": -2.79,
      "ret6m": -20.09,
      "ret1y": -25.98,
      "ret2y": -14.48,
      "ret3y": 6.41
    },
    {
      "code": "952313",
      "name": "国泰海通君得益三个月持有混合(FOF)C",
      "type": "GTHTJDYSGYCYHHFOFC",
      "nav": 1.2085,
      "ret1w": 0.35,
      "ret1m": -0.61,
      "ret3m": -1.99,
      "ret6m": -12.71,
      "ret1y": -19.8,
      "ret2y": -12.22,
      "ret3y": 4.83
    },
    {
      "code": "952013",
      "name": "国泰海通君得益三个月持有混合(FOF)A",
      "type": "GTHTJDYSGYCYHHFOFA",
      "nav": 1.2375,
      "ret1w": 0.35,
      "ret1m": -0.6,
      "ret3m": -1.96,
      "ret6m": -12.62,
      "ret1y": -19.64,
      "ret2y": -11.87,
      "ret3y": 5.68
    },
    {
      "code": "890008",
      "name": "长江智选3个月持有混合(FOF)A",
      "type": "CJZX3GYCYHHFOFA",
      "nav": 1.7547,
      "ret1w": 0.62,
      "ret1m": 0.04,
      "ret3m": 2.81,
      "ret6m": -12.46,
      "ret1y": -23.47,
      "ret2y": -7.64,
      "ret3y": 20.14
    },
    {
      "code": "881011",
      "name": "招商资管睿丰三个月持有期债券C",
      "type": "ZSZGRFSGYCYQZQC",
      "nav": 1.1545,
      "ret1w": -0.02,
      "ret1m": 0.24,
      "ret3m": -0.59,
      "ret6m": -0.63,
      "ret1y": -0.99,
      "ret2y": 0.66,
      "ret3y": 3.7
    },
    {
      "code": "881010",
      "name": "招商资管睿丰三个月持有期债券A",
      "type": "ZSZGRFSGYCYQZQA",
      "nav": 1.1752,
      "ret1w": -0.02,
      "ret1m": 0.26,
      "ret3m": -0.57,
      "ret6m": -0.55,
      "ret1y": -0.84,
      "ret2y": 0.97,
      "ret3y": 4.34
    },
    {
      "code": "880002",
      "name": "招商资管招朝鑫中短债债券A",
      "type": "ZSZGZCXZDZZQA",
      "nav": 1.0895,
      "ret1w": 0.01,
      "ret1m": 0.09,
      "ret3m": 0.13,
      "ret6m": 0.43,
      "ret1y": 0.8,
      "ret2y": 1.87,
      "ret3y": 3.12
    },
    {
      "code": "750003",
      "name": "安信目标收益债券C",
      "type": "AXMBSYZQC",
      "nav": 1.4119,
      "ret1w": 0.03,
      "ret1m": 0.11,
      "ret3m": -0.02,
      "ret6m": 0.18,
      "ret1y": 0.25,
      "ret2y": 0.6,
      "ret3y": 2.91
    },
    {
      "code": "750002",
      "name": "安信目标收益债券A",
      "type": "AXMBSYZQA",
      "nav": 1.4658,
      "ret1w": 0.03,
      "ret1m": 0.12,
      "ret3m": 0.01,
      "ret6m": 0.28,
      "ret1y": 0.45,
      "ret2y": 1.0,
      "ret3y": 3.74
    },
    {
      "code": "720003",
      "name": "财通收益增强债券A",
      "type": "CTSYZQZQA",
      "nav": 1.8238,
      "ret1w": -0.99,
      "ret1m": -0.41,
      "ret3m": -4.85,
      "ret6m": -13.55,
      "ret1y": -12.61,
      "ret2y": 5.41,
      "ret3y": 24.9
    },
    {
      "code": "720002",
      "name": "财通可转债债券A",
      "type": "CTKZZZQA",
      "nav": 0.9706,
      "ret1w": -1.24,
      "ret1m": -0.3,
      "ret3m": -8.02,
      "ret6m": -20.64,
      "ret1y": -21.68,
      "ret2y": -14.27,
      "ret3y": 1.07
    }
  ],
  "fundHistories": {
    "671030": [
      {
        "date": "2026-11-16",
        "nav": 3.7654
      },
      {
        "date": "2026-11-17",
        "nav": 3.6692
      },
      {
        "date": "2026-11-18",
        "nav": 3.6062
      },
      {
        "date": "2026-11-19",
        "nav": 3.5039
      },
      {
        "date": "2026-11-20",
        "nav": 3.2803
      },
      {
        "date": "2026-11-23",
        "nav": 3.5559
      },
      {
        "date": "2026-11-24",
        "nav": 3.6161
      },
      {
        "date": "2026-11-25",
        "nav": 3.3638
      },
      {
        "date": "2026-11-26",
        "nav": 3.2983
      },
      {
        "date": "2026-11-27",
        "nav": 3.7025
      },
      {
        "date": "2026-11-30",
        "nav": 4.0292
      },
      {
        "date": "2026-12-01",
        "nav": 3.986
      },
      {
        "date": "2026-12-02",
        "nav": 4.029
      },
      {
        "date": "2026-12-03",
        "nav": 3.9403
      },
      {
        "date": "2026-12-04",
        "nav": 3.8701
      },
      {
        "date": "2026-12-07",
        "nav": 3.7323
      },
      {
        "date": "2026-12-08",
        "nav": 3.9109
      },
      {
        "date": "2026-12-09",
        "nav": 3.9718
      },
      {
        "date": "2026-12-10",
        "nav": 3.9872
      },
      {
        "date": "2026-12-11",
        "nav": 3.9417
      }
    ],
    "580008": [
      {
        "date": "2026-11-16",
        "nav": 2.5977
      },
      {
        "date": "2026-11-17",
        "nav": 2.5898
      },
      {
        "date": "2026-11-18",
        "nav": 2.6008
      },
      {
        "date": "2026-11-19",
        "nav": 2.6355
      },
      {
        "date": "2026-11-20",
        "nav": 2.5789
      },
      {
        "date": "2026-11-23",
        "nav": 2.6229
      },
      {
        "date": "2026-11-24",
        "nav": 2.6493
      },
      {
        "date": "2026-11-25",
        "nav": 2.5594
      },
      {
        "date": "2026-11-26",
        "nav": 2.5757
      },
      {
        "date": "2026-11-27",
        "nav": 2.8603
      },
      {
        "date": "2026-11-30",
        "nav": 2.9793
      },
      {
        "date": "2026-12-01",
        "nav": 2.8877
      },
      {
        "date": "2026-12-02",
        "nav": 2.9113
      },
      {
        "date": "2026-12-03",
        "nav": 2.8784
      },
      {
        "date": "2026-12-04",
        "nav": 2.7487
      },
      {
        "date": "2026-12-07",
        "nav": 2.6621
      },
      {
        "date": "2026-12-08",
        "nav": 2.7131
      },
      {
        "date": "2026-12-09",
        "nav": 2.694
      },
      {
        "date": "2026-12-10",
        "nav": 2.7169
      },
      {
        "date": "2026-12-11",
        "nav": 2.6485
      }
    ],
    "540010": [
      {
        "date": "2026-11-16",
        "nav": 2.9717
      },
      {
        "date": "2026-11-17",
        "nav": 2.889
      },
      {
        "date": "2026-11-18",
        "nav": 2.9506
      },
      {
        "date": "2026-11-19",
        "nav": 2.9648
      },
      {
        "date": "2026-11-20",
        "nav": 2.7862
      },
      {
        "date": "2026-11-23",
        "nav": 2.9703
      },
      {
        "date": "2026-11-24",
        "nav": 2.9625
      },
      {
        "date": "2026-11-25",
        "nav": 2.9003
      },
      {
        "date": "2026-11-26",
        "nav": 2.9532
      },
      {
        "date": "2026-11-27",
        "nav": 3.4732
      },
      {
        "date": "2026-11-30",
        "nav": 3.7633
      },
      {
        "date": "2026-12-01",
        "nav": 3.6612
      },
      {
        "date": "2026-12-02",
        "nav": 3.7293
      },
      {
        "date": "2026-12-03",
        "nav": 3.7429
      },
      {
        "date": "2026-12-04",
        "nav": 3.4916
      },
      {
        "date": "2026-12-07",
        "nav": 3.2982
      },
      {
        "date": "2026-12-08",
        "nav": 3.3675
      },
      {
        "date": "2026-12-09",
        "nav": 3.3412
      },
      {
        "date": "2026-12-10",
        "nav": 3.4084
      },
      {
        "date": "2026-12-11",
        "nav": 3.2984
      }
    ],
    "540009": [
      {
        "date": "2026-11-16",
        "nav": 0.7771
      },
      {
        "date": "2026-11-17",
        "nav": 0.7803
      },
      {
        "date": "2026-11-18",
        "nav": 0.7734
      },
      {
        "date": "2026-11-19",
        "nav": 0.7744
      },
      {
        "date": "2026-11-20",
        "nav": 0.7701
      },
      {
        "date": "2026-11-23",
        "nav": 0.7718
      },
      {
        "date": "2026-11-24",
        "nav": 0.7724
      },
      {
        "date": "2026-11-25",
        "nav": 0.7685
      },
      {
        "date": "2026-11-26",
        "nav": 0.7611
      },
      {
        "date": "2026-11-27",
        "nav": 0.7606
      },
      {
        "date": "2026-11-30",
        "nav": 0.7615
      },
      {
        "date": "2026-12-01",
        "nav": 0.763
      },
      {
        "date": "2026-12-02",
        "nav": 0.7674
      },
      {
        "date": "2026-12-03",
        "nav": 0.7688
      },
      {
        "date": "2026-12-04",
        "nav": 0.7786
      },
      {
        "date": "2026-12-07",
        "nav": 0.8033
      },
      {
        "date": "2026-12-08",
        "nav": 0.8024
      },
      {
        "date": "2026-12-09",
        "nav": 0.7936
      },
      {
        "date": "2026-12-10",
        "nav": 0.8098
      },
      {
        "date": "2026-12-11",
        "nav": 0.8183
      }
    ],
    "540008": [
      {
        "date": "2026-11-16",
        "nav": 1.8989
      },
      {
        "date": "2026-11-17",
        "nav": 1.8709
      },
      {
        "date": "2026-11-18",
        "nav": 1.8468
      },
      {
        "date": "2026-11-19",
        "nav": 1.8557
      },
      {
        "date": "2026-11-20",
        "nav": 1.8074
      },
      {
        "date": "2026-11-23",
        "nav": 1.8206
      },
      {
        "date": "2026-11-24",
        "nav": 1.8111
      },
      {
        "date": "2026-11-25",
        "nav": 1.7599
      },
      {
        "date": "2026-11-26",
        "nav": 1.7269
      },
      {
        "date": "2026-11-27",
        "nav": 1.8135
      },
      {
        "date": "2026-11-30",
        "nav": 1.8464
      },
      {
        "date": "2026-12-01",
        "nav": 1.8163
      },
      {
        "date": "2026-12-02",
        "nav": 1.8116
      },
      {
        "date": "2026-12-03",
        "nav": 1.8099
      },
      {
        "date": "2026-12-04",
        "nav": 1.7573
      },
      {
        "date": "2026-12-07",
        "nav": 1.7475
      },
      {
        "date": "2026-12-08",
        "nav": 1.7746
      },
      {
        "date": "2026-12-09",
        "nav": 1.7611
      },
      {
        "date": "2026-12-10",
        "nav": 1.7757
      },
      {
        "date": "2026-12-11",
        "nav": 1.7755
      }
    ],
    "540007": [
      {
        "date": "2026-11-16",
        "nav": 2.5828
      },
      {
        "date": "2026-11-17",
        "nav": 2.5551
      },
      {
        "date": "2026-11-18",
        "nav": 2.5156
      },
      {
        "date": "2026-11-19",
        "nav": 2.5167
      },
      {
        "date": "2026-11-20",
        "nav": 2.4252
      },
      {
        "date": "2026-11-23",
        "nav": 2.4621
      },
      {
        "date": "2026-11-24",
        "nav": 2.4492
      },
      {
        "date": "2026-11-25",
        "nav": 2.3769
      },
      {
        "date": "2026-11-26",
        "nav": 2.3397
      },
      {
        "date": "2026-11-27",
        "nav": 2.4216
      },
      {
        "date": "2026-11-30",
        "nav": 2.4522
      },
      {
        "date": "2026-12-01",
        "nav": 2.4343
      },
      {
        "date": "2026-12-02",
        "nav": 2.4291
      },
      {
        "date": "2026-12-03",
        "nav": 2.4355
      },
      {
        "date": "2026-12-04",
        "nav": 2.3804
      },
      {
        "date": "2026-12-07",
        "nav": 2.3776
      },
      {
        "date": "2026-12-08",
        "nav": 2.4552
      },
      {
        "date": "2026-12-09",
        "nav": 2.4401
      },
      {
        "date": "2026-12-10",
        "nav": 2.4618
      },
      {
        "date": "2026-12-11",
        "nav": 2.4921
      }
    ],
    "540006": [
      {
        "date": "2026-11-16",
        "nav": 5.2611
      },
      {
        "date": "2026-11-17",
        "nav": 5.2786
      },
      {
        "date": "2026-11-18",
        "nav": 5.2812
      },
      {
        "date": "2026-11-19",
        "nav": 5.2733
      },
      {
        "date": "2026-11-20",
        "nav": 5.1939
      },
      {
        "date": "2026-11-23",
        "nav": 5.2054
      },
      {
        "date": "2026-11-24",
        "nav": 5.2144
      },
      {
        "date": "2026-11-25",
        "nav": 5.1185
      },
      {
        "date": "2026-11-26",
        "nav": 5.1066
      },
      {
        "date": "2026-11-27",
        "nav": 5.3181
      },
      {
        "date": "2026-11-30",
        "nav": 5.3586
      },
      {
        "date": "2026-12-01",
        "nav": 5.3266
      },
      {
        "date": "2026-12-02",
        "nav": 5.2649
      },
      {
        "date": "2026-12-03",
        "nav": 5.2572
      },
      {
        "date": "2026-12-04",
        "nav": 5.1452
      },
      {
        "date": "2026-12-07",
        "nav": 5.1825
      },
      {
        "date": "2026-12-08",
        "nav": 5.2179
      },
      {
        "date": "2026-12-09",
        "nav": 5.1796
      },
      {
        "date": "2026-12-10",
        "nav": 5.2359
      },
      {
        "date": "2026-12-11",
        "nav": 5.2446
      }
    ],
    "519975": [
      {
        "date": "2026-11-16",
        "nav": 1.593
      },
      {
        "date": "2026-11-17",
        "nav": 1.579
      },
      {
        "date": "2026-11-18",
        "nav": 1.579
      },
      {
        "date": "2026-11-19",
        "nav": 1.562
      },
      {
        "date": "2026-11-20",
        "nav": 1.493
      },
      {
        "date": "2026-11-23",
        "nav": 1.541
      },
      {
        "date": "2026-11-24",
        "nav": 1.536
      },
      {
        "date": "2026-11-25",
        "nav": 1.468
      },
      {
        "date": "2026-11-26",
        "nav": 1.46
      },
      {
        "date": "2026-11-27",
        "nav": 1.577
      },
      {
        "date": "2026-11-30",
        "nav": 1.647
      },
      {
        "date": "2026-12-01",
        "nav": 1.643
      },
      {
        "date": "2026-12-02",
        "nav": 1.661
      },
      {
        "date": "2026-12-03",
        "nav": 1.668
      },
      {
        "date": "2026-12-04",
        "nav": 1.599
      },
      {
        "date": "2026-12-07",
        "nav": 1.579
      },
      {
        "date": "2026-12-08",
        "nav": 1.627
      },
      {
        "date": "2026-12-09",
        "nav": 1.611
      },
      {
        "date": "2026-12-10",
        "nav": 1.633
      },
      {
        "date": "2026-12-11",
        "nav": 1.624
      }
    ],
    "519965": [
      {
        "date": "2026-11-16",
        "nav": 1.0732
      },
      {
        "date": "2026-11-17",
        "nav": 1.0691
      },
      {
        "date": "2026-11-18",
        "nav": 1.078
      },
      {
        "date": "2026-11-19",
        "nav": 1.0782
      },
      {
        "date": "2026-11-20",
        "nav": 1.0475
      },
      {
        "date": "2026-11-23",
        "nav": 1.0684
      },
      {
        "date": "2026-11-24",
        "nav": 1.0671
      },
      {
        "date": "2026-11-25",
        "nav": 1.0324
      },
      {
        "date": "2026-11-26",
        "nav": 1.0339
      },
      {
        "date": "2026-11-27",
        "nav": 1.1075
      },
      {
        "date": "2026-11-30",
        "nav": 1.1462
      },
      {
        "date": "2026-12-01",
        "nav": 1.1406
      },
      {
        "date": "2026-12-02",
        "nav": 1.1492
      },
      {
        "date": "2026-12-03",
        "nav": 1.1489
      },
      {
        "date": "2026-12-04",
        "nav": 1.1066
      },
      {
        "date": "2026-12-07",
        "nav": 1.0938
      },
      {
        "date": "2026-12-08",
        "nav": 1.1159
      },
      {
        "date": "2026-12-09",
        "nav": 1.1047
      },
      {
        "date": "2026-12-10",
        "nav": 1.1156
      },
      {
        "date": "2026-12-11",
        "nav": 1.1053
      }
    ],
    "519935": [
      {
        "date": "2026-11-16",
        "nav": 2.462
      },
      {
        "date": "2026-11-17",
        "nav": 2.466
      },
      {
        "date": "2026-11-18",
        "nav": 2.463
      },
      {
        "date": "2026-11-19",
        "nav": 2.465
      },
      {
        "date": "2026-11-20",
        "nav": 2.395
      },
      {
        "date": "2026-11-23",
        "nav": 2.416
      },
      {
        "date": "2026-11-24",
        "nav": 2.425
      },
      {
        "date": "2026-11-25",
        "nav": 2.348
      },
      {
        "date": "2026-11-26",
        "nav": 2.354
      },
      {
        "date": "2026-11-27",
        "nav": 2.5
      },
      {
        "date": "2026-11-30",
        "nav": 2.608
      },
      {
        "date": "2026-12-01",
        "nav": 2.56
      },
      {
        "date": "2026-12-02",
        "nav": 2.597
      },
      {
        "date": "2026-12-03",
        "nav": 2.562
      },
      {
        "date": "2026-12-04",
        "nav": 2.49
      },
      {
        "date": "2026-12-07",
        "nav": 2.441
      },
      {
        "date": "2026-12-08",
        "nav": 2.492
      },
      {
        "date": "2026-12-09",
        "nav": 2.453
      },
      {
        "date": "2026-12-10",
        "nav": 2.467
      },
      {
        "date": "2026-12-11",
        "nav": 2.433
      }
    ],
    "519714": [
      {
        "date": "2026-11-16",
        "nav": 1.172
      },
      {
        "date": "2026-11-17",
        "nav": 1.178
      },
      {
        "date": "2026-11-18",
        "nav": 1.166
      },
      {
        "date": "2026-11-19",
        "nav": 1.167
      },
      {
        "date": "2026-11-20",
        "nav": 1.144
      },
      {
        "date": "2026-11-23",
        "nav": 1.154
      },
      {
        "date": "2026-11-24",
        "nav": 1.15
      },
      {
        "date": "2026-11-25",
        "nav": 1.146
      },
      {
        "date": "2026-11-26",
        "nav": 1.14
      },
      {
        "date": "2026-11-27",
        "nav": 1.156
      },
      {
        "date": "2026-11-30",
        "nav": 1.161
      },
      {
        "date": "2026-12-01",
        "nav": 1.159
      },
      {
        "date": "2026-12-02",
        "nav": 1.168
      },
      {
        "date": "2026-12-03",
        "nav": 1.173
      },
      {
        "date": "2026-12-04",
        "nav": 1.185
      },
      {
        "date": "2026-12-07",
        "nav": 1.222
      },
      {
        "date": "2026-12-08",
        "nav": 1.222
      },
      {
        "date": "2026-12-09",
        "nav": 1.208
      },
      {
        "date": "2026-12-10",
        "nav": 1.231
      },
      {
        "date": "2026-12-11",
        "nav": 1.234
      }
    ],
    "519673": [
      {
        "date": "2026-11-16",
        "nav": 2.203
      },
      {
        "date": "2026-11-17",
        "nav": 2.179
      },
      {
        "date": "2026-11-18",
        "nav": 2.142
      },
      {
        "date": "2026-11-19",
        "nav": 2.097
      },
      {
        "date": "2026-11-20",
        "nav": 1.982
      },
      {
        "date": "2026-11-23",
        "nav": 2.041
      },
      {
        "date": "2026-11-24",
        "nav": 2.009
      },
      {
        "date": "2026-11-25",
        "nav": 1.959
      },
      {
        "date": "2026-11-26",
        "nav": 1.917
      },
      {
        "date": "2026-11-27",
        "nav": 2.052
      },
      {
        "date": "2026-11-30",
        "nav": 2.099
      },
      {
        "date": "2026-12-01",
        "nav": 2.073
      },
      {
        "date": "2026-12-02",
        "nav": 2.089
      },
      {
        "date": "2026-12-03",
        "nav": 2.107
      },
      {
        "date": "2026-12-04",
        "nav": 2.028
      },
      {
        "date": "2026-12-07",
        "nav": 2.042
      },
      {
        "date": "2026-12-08",
        "nav": 2.101
      },
      {
        "date": "2026-12-09",
        "nav": 2.077
      },
      {
        "date": "2026-12-10",
        "nav": 2.117
      },
      {
        "date": "2026-12-11",
        "nav": 2.122
      }
    ],
    "519606": [
      {
        "date": "2026-11-16",
        "nav": 1.1563
      },
      {
        "date": "2026-11-17",
        "nav": 1.188
      },
      {
        "date": "2026-11-18",
        "nav": 1.2087
      },
      {
        "date": "2026-11-19",
        "nav": 1.232
      },
      {
        "date": "2026-11-20",
        "nav": 1.1889
      },
      {
        "date": "2026-11-23",
        "nav": 1.1803
      },
      {
        "date": "2026-11-24",
        "nav": 1.1991
      },
      {
        "date": "2026-11-25",
        "nav": 1.1101
      },
      {
        "date": "2026-11-26",
        "nav": 1.095
      },
      {
        "date": "2026-11-27",
        "nav": 1.2781
      },
      {
        "date": "2026-11-30",
        "nav": 1.4082
      },
      {
        "date": "2026-12-01",
        "nav": 1.3512
      },
      {
        "date": "2026-12-02",
        "nav": 1.3822
      },
      {
        "date": "2026-12-03",
        "nav": 1.3703
      },
      {
        "date": "2026-12-04",
        "nav": 1.3456
      },
      {
        "date": "2026-12-07",
        "nav": 1.3167
      },
      {
        "date": "2026-12-08",
        "nav": 1.3475
      },
      {
        "date": "2026-12-09",
        "nav": 1.3536
      },
      {
        "date": "2026-12-10",
        "nav": 1.3835
      },
      {
        "date": "2026-12-11",
        "nav": 1.3404
      }
    ],
    "519193": [
      {
        "date": "2026-11-16",
        "nav": 1.9103
      },
      {
        "date": "2026-11-17",
        "nav": 1.9111
      },
      {
        "date": "2026-11-18",
        "nav": 1.895
      },
      {
        "date": "2026-11-19",
        "nav": 1.8957
      },
      {
        "date": "2026-11-20",
        "nav": 1.8781
      },
      {
        "date": "2026-11-23",
        "nav": 1.8698
      },
      {
        "date": "2026-11-24",
        "nav": 1.869
      },
      {
        "date": "2026-11-25",
        "nav": 1.8692
      },
      {
        "date": "2026-11-26",
        "nav": 1.8551
      },
      {
        "date": "2026-11-27",
        "nav": 1.8694
      },
      {
        "date": "2026-11-30",
        "nav": 1.8765
      },
      {
        "date": "2026-12-01",
        "nav": 1.8788
      },
      {
        "date": "2026-12-02",
        "nav": 1.8833
      },
      {
        "date": "2026-12-03",
        "nav": 1.8815
      },
      {
        "date": "2026-12-04",
        "nav": 1.8945
      },
      {
        "date": "2026-12-07",
        "nav": 1.9337
      },
      {
        "date": "2026-12-08",
        "nav": 1.9331
      },
      {
        "date": "2026-12-09",
        "nav": 1.9243
      },
      {
        "date": "2026-12-10",
        "nav": 1.9499
      },
      {
        "date": "2026-12-11",
        "nav": 1.9584
      }
    ],
    "501219": [
      {
        "date": "2026-11-16",
        "nav": 1.3668
      },
      {
        "date": "2026-11-17",
        "nav": 1.3583
      },
      {
        "date": "2026-11-18",
        "nav": 1.3631
      },
      {
        "date": "2026-11-19",
        "nav": 1.3531
      },
      {
        "date": "2026-11-20",
        "nav": 1.3051
      },
      {
        "date": "2026-11-23",
        "nav": 1.3294
      },
      {
        "date": "2026-11-24",
        "nav": 1.3283
      },
      {
        "date": "2026-11-25",
        "nav": 1.2836
      },
      {
        "date": "2026-11-26",
        "nav": 1.2851
      },
      {
        "date": "2026-11-27",
        "nav": 1.3695
      },
      {
        "date": "2026-11-30",
        "nav": 1.423
      },
      {
        "date": "2026-12-01",
        "nav": 1.4218
      },
      {
        "date": "2026-12-02",
        "nav": 1.4414
      },
      {
        "date": "2026-12-03",
        "nav": 1.4526
      },
      {
        "date": "2026-12-04",
        "nav": 1.3964
      },
      {
        "date": "2026-12-07",
        "nav": 1.3785
      },
      {
        "date": "2026-12-08",
        "nav": 1.4132
      },
      {
        "date": "2026-12-09",
        "nav": 1.3973
      },
      {
        "date": "2026-12-10",
        "nav": 1.4124
      },
      {
        "date": "2026-12-11",
        "nav": 1.4047
      }
    ],
    "501201": [
      {
        "date": "2026-11-16",
        "nav": 1.3045
      },
      {
        "date": "2026-11-17",
        "nav": 1.2769
      },
      {
        "date": "2026-11-18",
        "nav": 1.2851
      },
      {
        "date": "2026-11-19",
        "nav": 1.2817
      },
      {
        "date": "2026-11-20",
        "nav": 1.2146
      },
      {
        "date": "2026-11-23",
        "nav": 1.2555
      },
      {
        "date": "2026-11-24",
        "nav": 1.2636
      },
      {
        "date": "2026-11-25",
        "nav": 1.2
      },
      {
        "date": "2026-11-26",
        "nav": 1.2114
      },
      {
        "date": "2026-11-27",
        "nav": 1.397
      },
      {
        "date": "2026-11-30",
        "nav": 1.5249
      },
      {
        "date": "2026-12-01",
        "nav": 1.4964
      },
      {
        "date": "2026-12-02",
        "nav": 1.5505
      },
      {
        "date": "2026-12-03",
        "nav": 1.5431
      },
      {
        "date": "2026-12-04",
        "nav": 1.4569
      },
      {
        "date": "2026-12-07",
        "nav": 1.393
      },
      {
        "date": "2026-12-08",
        "nav": 1.4266
      },
      {
        "date": "2026-12-09",
        "nav": 1.4186
      },
      {
        "date": "2026-12-10",
        "nav": 1.4325
      },
      {
        "date": "2026-12-11",
        "nav": 1.3941
      }
    ],
    "450009": [
      {
        "date": "2026-11-16",
        "nav": 2.5697
      },
      {
        "date": "2026-11-17",
        "nav": 2.5725
      },
      {
        "date": "2026-11-18",
        "nav": 2.5554
      },
      {
        "date": "2026-11-19",
        "nav": 2.546
      },
      {
        "date": "2026-11-20",
        "nav": 2.5019
      },
      {
        "date": "2026-11-23",
        "nav": 2.5245
      },
      {
        "date": "2026-11-24",
        "nav": 2.5148
      },
      {
        "date": "2026-11-25",
        "nav": 2.491
      },
      {
        "date": "2026-11-26",
        "nav": 2.4948
      },
      {
        "date": "2026-11-27",
        "nav": 2.5582
      },
      {
        "date": "2026-11-30",
        "nav": 2.5886
      },
      {
        "date": "2026-12-01",
        "nav": 2.5908
      },
      {
        "date": "2026-12-02",
        "nav": 2.5898
      },
      {
        "date": "2026-12-03",
        "nav": 2.5833
      },
      {
        "date": "2026-12-04",
        "nav": 2.5604
      },
      {
        "date": "2026-12-07",
        "nav": 2.5907
      },
      {
        "date": "2026-12-08",
        "nav": 2.6232
      },
      {
        "date": "2026-12-09",
        "nav": 2.6117
      },
      {
        "date": "2026-12-10",
        "nav": 2.6432
      },
      {
        "date": "2026-12-11",
        "nav": 2.6385
      }
    ],
    "399011": [
      {
        "date": "2026-11-16",
        "nav": 0.895
      },
      {
        "date": "2026-11-17",
        "nav": 0.889
      },
      {
        "date": "2026-11-18",
        "nav": 0.874
      },
      {
        "date": "2026-11-19",
        "nav": 0.868
      },
      {
        "date": "2026-11-20",
        "nav": 0.84
      },
      {
        "date": "2026-11-23",
        "nav": 0.874
      },
      {
        "date": "2026-11-24",
        "nav": 0.866
      },
      {
        "date": "2026-11-25",
        "nav": 0.852
      },
      {
        "date": "2026-11-26",
        "nav": 0.854
      },
      {
        "date": "2026-11-27",
        "nav": 0.909
      },
      {
        "date": "2026-11-30",
        "nav": 0.929
      },
      {
        "date": "2026-12-01",
        "nav": 0.908
      },
      {
        "date": "2026-12-02",
        "nav": 0.908
      },
      {
        "date": "2026-12-03",
        "nav": 0.916
      },
      {
        "date": "2026-12-04",
        "nav": 0.905
      },
      {
        "date": "2026-12-07",
        "nav": 0.901
      },
      {
        "date": "2026-12-08",
        "nav": 0.92
      },
      {
        "date": "2026-12-09",
        "nav": 0.907
      },
      {
        "date": "2026-12-10",
        "nav": 0.915
      },
      {
        "date": "2026-12-11",
        "nav": 0.904
      }
    ],
    "376510": [
      {
        "date": "2026-11-16",
        "nav": 2.4334
      },
      {
        "date": "2026-11-17",
        "nav": 2.4482
      },
      {
        "date": "2026-11-18",
        "nav": 2.4363
      },
      {
        "date": "2026-11-19",
        "nav": 2.4413
      },
      {
        "date": "2026-11-20",
        "nav": 2.4353
      },
      {
        "date": "2026-11-23",
        "nav": 2.4205
      },
      {
        "date": "2026-11-24",
        "nav": 2.4183
      },
      {
        "date": "2026-11-25",
        "nav": 2.4207
      },
      {
        "date": "2026-11-26",
        "nav": 2.4206
      },
      {
        "date": "2026-11-27",
        "nav": 2.4138
      },
      {
        "date": "2026-11-30",
        "nav": 2.4086
      },
      {
        "date": "2026-12-01",
        "nav": 2.4212
      },
      {
        "date": "2026-12-02",
        "nav": 2.4189
      },
      {
        "date": "2026-12-03",
        "nav": 2.4224
      },
      {
        "date": "2026-12-04",
        "nav": 2.4466
      },
      {
        "date": "2026-12-07",
        "nav": 2.4996
      },
      {
        "date": "2026-12-08",
        "nav": 2.4959
      },
      {
        "date": "2026-12-09",
        "nav": 2.4831
      },
      {
        "date": "2026-12-10",
        "nav": 2.5088
      },
      {
        "date": "2026-12-11",
        "nav": 2.5193
      }
    ],
    "360001": [
      {
        "date": "2026-11-16",
        "nav": 1.1657
      },
      {
        "date": "2026-11-17",
        "nav": 1.1614
      },
      {
        "date": "2026-11-18",
        "nav": 1.1568
      },
      {
        "date": "2026-11-19",
        "nav": 1.145
      },
      {
        "date": "2026-11-20",
        "nav": 1.1101
      },
      {
        "date": "2026-11-23",
        "nav": 1.129
      },
      {
        "date": "2026-11-24",
        "nav": 1.1284
      },
      {
        "date": "2026-11-25",
        "nav": 1.0951
      },
      {
        "date": "2026-11-26",
        "nav": 1.0974
      },
      {
        "date": "2026-11-27",
        "nav": 1.1628
      },
      {
        "date": "2026-11-30",
        "nav": 1.2001
      },
      {
        "date": "2026-12-01",
        "nav": 1.1901
      },
      {
        "date": "2026-12-02",
        "nav": 1.2024
      },
      {
        "date": "2026-12-03",
        "nav": 1.2091
      },
      {
        "date": "2026-12-04",
        "nav": 1.1762
      },
      {
        "date": "2026-12-07",
        "nav": 1.1603
      },
      {
        "date": "2026-12-08",
        "nav": 1.1872
      },
      {
        "date": "2026-12-09",
        "nav": 1.1776
      },
      {
        "date": "2026-12-10",
        "nav": 1.1904
      },
      {
        "date": "2026-12-11",
        "nav": 1.1837
      }
    ],
    "970185": [
      {
        "date": "2026-11-16",
        "nav": 0.9228
      },
      {
        "date": "2026-11-17",
        "nav": 0.9115
      },
      {
        "date": "2026-11-18",
        "nav": 0.9197
      },
      {
        "date": "2026-11-19",
        "nav": 0.9222
      },
      {
        "date": "2026-11-20",
        "nav": 0.8932
      },
      {
        "date": "2026-11-23",
        "nav": 0.9076
      },
      {
        "date": "2026-11-24",
        "nav": 0.9107
      },
      {
        "date": "2026-11-25",
        "nav": 0.8754
      },
      {
        "date": "2026-11-26",
        "nav": 0.8757
      },
      {
        "date": "2026-11-27",
        "nav": 0.9516
      },
      {
        "date": "2026-11-30",
        "nav": 0.9981
      },
      {
        "date": "2026-12-01",
        "nav": 0.9889
      },
      {
        "date": "2026-12-02",
        "nav": 1.004
      },
      {
        "date": "2026-12-03",
        "nav": 0.9994
      },
      {
        "date": "2026-12-04",
        "nav": 0.9703
      },
      {
        "date": "2026-12-07",
        "nav": 0.9561
      },
      {
        "date": "2026-12-08",
        "nav": 0.9754
      },
      {
        "date": "2026-12-09",
        "nav": 0.9737
      },
      {
        "date": "2026-12-10",
        "nav": 0.9786
      },
      {
        "date": "2026-12-11",
        "nav": 0.967
      }
    ],
    "970184": [
      {
        "date": "2026-11-16",
        "nav": 0.9824
      },
      {
        "date": "2026-11-17",
        "nav": 0.9704
      },
      {
        "date": "2026-11-18",
        "nav": 0.9791
      },
      {
        "date": "2026-11-19",
        "nav": 0.9818
      },
      {
        "date": "2026-11-20",
        "nav": 0.951
      },
      {
        "date": "2026-11-23",
        "nav": 0.9663
      },
      {
        "date": "2026-11-24",
        "nav": 0.9697
      },
      {
        "date": "2026-11-25",
        "nav": 0.932
      },
      {
        "date": "2026-11-26",
        "nav": 0.9324
      },
      {
        "date": "2026-11-27",
        "nav": 1.0132
      },
      {
        "date": "2026-11-30",
        "nav": 1.0628
      },
      {
        "date": "2026-12-01",
        "nav": 1.0529
      },
      {
        "date": "2026-12-02",
        "nav": 1.0691
      },
      {
        "date": "2026-12-03",
        "nav": 1.0642
      },
      {
        "date": "2026-12-04",
        "nav": 1.0332
      },
      {
        "date": "2026-12-07",
        "nav": 1.0181
      },
      {
        "date": "2026-12-08",
        "nav": 1.0387
      },
      {
        "date": "2026-12-09",
        "nav": 1.0369
      },
      {
        "date": "2026-12-10",
        "nav": 1.0421
      },
      {
        "date": "2026-12-11",
        "nav": 1.0298
      }
    ],
    "970121": [
      {
        "date": "2026-11-16",
        "nav": 1.0357
      },
      {
        "date": "2026-11-17",
        "nav": 1.0374
      },
      {
        "date": "2026-11-18",
        "nav": 1.0345
      },
      {
        "date": "2026-11-19",
        "nav": 1.0307
      },
      {
        "date": "2026-11-20",
        "nav": 1.0295
      },
      {
        "date": "2026-11-23",
        "nav": 1.0305
      },
      {
        "date": "2026-11-24",
        "nav": 1.0295
      },
      {
        "date": "2026-11-25",
        "nav": 1.0234
      },
      {
        "date": "2026-11-26",
        "nav": 1.0205
      },
      {
        "date": "2026-11-27",
        "nav": 1.0271
      },
      {
        "date": "2026-11-30",
        "nav": 1.0291
      },
      {
        "date": "2026-12-01",
        "nav": 1.0281
      },
      {
        "date": "2026-12-02",
        "nav": 1.0263
      },
      {
        "date": "2026-12-03",
        "nav": 1.0253
      },
      {
        "date": "2026-12-04",
        "nav": 1.0247
      },
      {
        "date": "2026-12-07",
        "nav": 1.0272
      },
      {
        "date": "2026-12-08",
        "nav": 1.027
      },
      {
        "date": "2026-12-09",
        "nav": 1.0262
      },
      {
        "date": "2026-12-10",
        "nav": 1.0281
      },
      {
        "date": "2026-12-11",
        "nav": 1.0299
      }
    ],
    "970119": [
      {
        "date": "2026-11-16",
        "nav": 1.0113
      },
      {
        "date": "2026-11-17",
        "nav": 1.0131
      },
      {
        "date": "2026-11-18",
        "nav": 1.0102
      },
      {
        "date": "2026-11-19",
        "nav": 1.0065
      },
      {
        "date": "2026-11-20",
        "nav": 1.0054
      },
      {
        "date": "2026-11-23",
        "nav": 1.0063
      },
      {
        "date": "2026-11-24",
        "nav": 1.0054
      },
      {
        "date": "2026-11-25",
        "nav": 0.9995
      },
      {
        "date": "2026-11-26",
        "nav": 0.9966
      },
      {
        "date": "2026-11-27",
        "nav": 1.0031
      },
      {
        "date": "2026-11-30",
        "nav": 1.0051
      },
      {
        "date": "2026-12-01",
        "nav": 1.0042
      },
      {
        "date": "2026-12-02",
        "nav": 1.0024
      },
      {
        "date": "2026-12-03",
        "nav": 1.0015
      },
      {
        "date": "2026-12-04",
        "nav": 1.0009
      },
      {
        "date": "2026-12-07",
        "nav": 1.0034
      },
      {
        "date": "2026-12-08",
        "nav": 1.0032
      },
      {
        "date": "2026-12-09",
        "nav": 1.0024
      },
      {
        "date": "2026-12-10",
        "nav": 1.0043
      },
      {
        "date": "2026-12-11",
        "nav": 1.006
      }
    ],
    "970069": [
      {
        "date": "2026-11-16",
        "nav": 0.7088
      },
      {
        "date": "2026-11-17",
        "nav": 0.7109
      },
      {
        "date": "2026-11-18",
        "nav": 0.7088
      },
      {
        "date": "2026-11-19",
        "nav": 0.7054
      },
      {
        "date": "2026-11-20",
        "nav": 0.6957
      },
      {
        "date": "2026-11-23",
        "nav": 0.6973
      },
      {
        "date": "2026-11-24",
        "nav": 0.6971
      },
      {
        "date": "2026-11-25",
        "nav": 0.6917
      },
      {
        "date": "2026-11-26",
        "nav": 0.686
      },
      {
        "date": "2026-11-27",
        "nav": 0.6884
      },
      {
        "date": "2026-11-30",
        "nav": 0.6903
      },
      {
        "date": "2026-12-01",
        "nav": 0.69
      },
      {
        "date": "2026-12-02",
        "nav": 0.6901
      },
      {
        "date": "2026-12-03",
        "nav": 0.692
      },
      {
        "date": "2026-12-04",
        "nav": 0.6983
      },
      {
        "date": "2026-12-07",
        "nav": 0.7123
      },
      {
        "date": "2026-12-08",
        "nav": 0.7106
      },
      {
        "date": "2026-12-09",
        "nav": 0.7053
      },
      {
        "date": "2026-12-10",
        "nav": 0.7117
      },
      {
        "date": "2026-12-11",
        "nav": 0.7159
      }
    ],
    "970067": [
      {
        "date": "2026-11-16",
        "nav": 0.7274
      },
      {
        "date": "2026-11-17",
        "nav": 0.7297
      },
      {
        "date": "2026-11-18",
        "nav": 0.7275
      },
      {
        "date": "2026-11-19",
        "nav": 0.724
      },
      {
        "date": "2026-11-20",
        "nav": 0.7141
      },
      {
        "date": "2026-11-23",
        "nav": 0.7157
      },
      {
        "date": "2026-11-24",
        "nav": 0.7156
      },
      {
        "date": "2026-11-25",
        "nav": 0.7101
      },
      {
        "date": "2026-11-26",
        "nav": 0.7042
      },
      {
        "date": "2026-11-27",
        "nav": 0.7067
      },
      {
        "date": "2026-11-30",
        "nav": 0.7087
      },
      {
        "date": "2026-12-01",
        "nav": 0.7083
      },
      {
        "date": "2026-12-02",
        "nav": 0.7084
      },
      {
        "date": "2026-12-03",
        "nav": 0.7104
      },
      {
        "date": "2026-12-04",
        "nav": 0.7169
      },
      {
        "date": "2026-12-07",
        "nav": 0.7313
      },
      {
        "date": "2026-12-08",
        "nav": 0.7295
      },
      {
        "date": "2026-12-09",
        "nav": 0.7241
      },
      {
        "date": "2026-12-10",
        "nav": 0.7307
      },
      {
        "date": "2026-12-11",
        "nav": 0.735
      }
    ],
    "959991": [
      {
        "date": "2026-11-16",
        "nav": 1.8875
      },
      {
        "date": "2026-11-17",
        "nav": 1.8705
      },
      {
        "date": "2026-11-18",
        "nav": 1.8833
      },
      {
        "date": "2026-11-19",
        "nav": 1.8891
      },
      {
        "date": "2026-11-20",
        "nav": 1.8622
      },
      {
        "date": "2026-11-23",
        "nav": 1.8967
      },
      {
        "date": "2026-11-24",
        "nav": 1.9077
      },
      {
        "date": "2026-11-25",
        "nav": 1.8682
      },
      {
        "date": "2026-11-26",
        "nav": 1.8927
      },
      {
        "date": "2026-11-27",
        "nav": 2.0401
      },
      {
        "date": "2026-11-30",
        "nav": 2.1207
      },
      {
        "date": "2026-12-01",
        "nav": 2.07
      },
      {
        "date": "2026-12-02",
        "nav": 2.0959
      },
      {
        "date": "2026-12-03",
        "nav": 2.0694
      },
      {
        "date": "2026-12-04",
        "nav": 1.9928
      },
      {
        "date": "2026-12-07",
        "nav": 1.9378
      },
      {
        "date": "2026-12-08",
        "nav": 1.9669
      },
      {
        "date": "2026-12-09",
        "nav": 1.9472
      },
      {
        "date": "2026-12-10",
        "nav": 1.9648
      },
      {
        "date": "2026-12-11",
        "nav": 1.9424
      }
    ],
    "952099": [
      {
        "date": "2026-11-16",
        "nav": 2.2627
      },
      {
        "date": "2026-11-17",
        "nav": 2.2412
      },
      {
        "date": "2026-11-18",
        "nav": 2.2176
      },
      {
        "date": "2026-11-19",
        "nav": 2.2031
      },
      {
        "date": "2026-11-20",
        "nav": 2.1324
      },
      {
        "date": "2026-11-23",
        "nav": 2.1863
      },
      {
        "date": "2026-11-24",
        "nav": 2.1916
      },
      {
        "date": "2026-11-25",
        "nav": 2.1354
      },
      {
        "date": "2026-11-26",
        "nav": 2.116
      },
      {
        "date": "2026-11-27",
        "nav": 2.2449
      },
      {
        "date": "2026-11-30",
        "nav": 2.3037
      },
      {
        "date": "2026-12-01",
        "nav": 2.2674
      },
      {
        "date": "2026-12-02",
        "nav": 2.2677
      },
      {
        "date": "2026-12-03",
        "nav": 2.2619
      },
      {
        "date": "2026-12-04",
        "nav": 2.2257
      },
      {
        "date": "2026-12-07",
        "nav": 2.2201
      },
      {
        "date": "2026-12-08",
        "nav": 2.2644
      },
      {
        "date": "2026-12-09",
        "nav": 2.2404
      },
      {
        "date": "2026-12-10",
        "nav": 2.2562
      },
      {
        "date": "2026-12-11",
        "nav": 2.2466
      }
    ],
    "952035": [
      {
        "date": "2026-11-16",
        "nav": 0.7018
      },
      {
        "date": "2026-11-17",
        "nav": 0.6924
      },
      {
        "date": "2026-11-18",
        "nav": 0.6817
      },
      {
        "date": "2026-11-19",
        "nav": 0.6722
      },
      {
        "date": "2026-11-20",
        "nav": 0.6486
      },
      {
        "date": "2026-11-23",
        "nav": 0.6729
      },
      {
        "date": "2026-11-24",
        "nav": 0.675
      },
      {
        "date": "2026-11-25",
        "nav": 0.6474
      },
      {
        "date": "2026-11-26",
        "nav": 0.6362
      },
      {
        "date": "2026-11-27",
        "nav": 0.6844
      },
      {
        "date": "2026-11-30",
        "nav": 0.7058
      },
      {
        "date": "2026-12-01",
        "nav": 0.6901
      },
      {
        "date": "2026-12-02",
        "nav": 0.6908
      },
      {
        "date": "2026-12-03",
        "nav": 0.6882
      },
      {
        "date": "2026-12-04",
        "nav": 0.6763
      },
      {
        "date": "2026-12-07",
        "nav": 0.6726
      },
      {
        "date": "2026-12-08",
        "nav": 0.6894
      },
      {
        "date": "2026-12-09",
        "nav": 0.676
      },
      {
        "date": "2026-12-10",
        "nav": 0.6858
      },
      {
        "date": "2026-12-11",
        "nav": 0.6837
      }
    ],
    "952004": [
      {
        "date": "2026-11-16",
        "nav": 3.8389
      },
      {
        "date": "2026-11-17",
        "nav": 3.7916
      },
      {
        "date": "2026-11-18",
        "nav": 3.756
      },
      {
        "date": "2026-11-19",
        "nav": 3.7146
      },
      {
        "date": "2026-11-20",
        "nav": 3.5907
      },
      {
        "date": "2026-11-23",
        "nav": 3.7293
      },
      {
        "date": "2026-11-24",
        "nav": 3.755
      },
      {
        "date": "2026-11-25",
        "nav": 3.6394
      },
      {
        "date": "2026-11-26",
        "nav": 3.5989
      },
      {
        "date": "2026-11-27",
        "nav": 3.8547
      },
      {
        "date": "2026-11-30",
        "nav": 3.9496
      },
      {
        "date": "2026-12-01",
        "nav": 3.868
      },
      {
        "date": "2026-12-02",
        "nav": 3.8738
      },
      {
        "date": "2026-12-03",
        "nav": 3.8594
      },
      {
        "date": "2026-12-04",
        "nav": 3.7756
      },
      {
        "date": "2026-12-07",
        "nav": 3.7414
      },
      {
        "date": "2026-12-08",
        "nav": 3.8343
      },
      {
        "date": "2026-12-09",
        "nav": 3.7876
      },
      {
        "date": "2026-12-10",
        "nav": 3.7934
      },
      {
        "date": "2026-12-11",
        "nav": 3.7689
      }
    ],
    "881007": [
      {
        "date": "2026-11-16",
        "nav": 0.4487
      },
      {
        "date": "2026-11-17",
        "nav": 0.4497
      },
      {
        "date": "2026-11-18",
        "nav": 0.4526
      },
      {
        "date": "2026-11-19",
        "nav": 0.4524
      },
      {
        "date": "2026-11-20",
        "nav": 0.45
      },
      {
        "date": "2026-11-23",
        "nav": 0.4476
      },
      {
        "date": "2026-11-24",
        "nav": 0.4513
      },
      {
        "date": "2026-11-25",
        "nav": 0.4414
      },
      {
        "date": "2026-11-26",
        "nav": 0.4401
      },
      {
        "date": "2026-11-27",
        "nav": 0.4557
      },
      {
        "date": "2026-11-30",
        "nav": 0.462
      },
      {
        "date": "2026-12-01",
        "nav": 0.4552
      },
      {
        "date": "2026-12-02",
        "nav": 0.4565
      },
      {
        "date": "2026-12-03",
        "nav": 0.4555
      },
      {
        "date": "2026-12-04",
        "nav": 0.4494
      },
      {
        "date": "2026-12-07",
        "nav": 0.4481
      },
      {
        "date": "2026-12-08",
        "nav": 0.451
      },
      {
        "date": "2026-12-09",
        "nav": 0.4513
      },
      {
        "date": "2026-12-10",
        "nav": 0.4526
      },
      {
        "date": "2026-12-11",
        "nav": 0.4455
      }
    ],
    "880007": [
      {
        "date": "2026-11-16",
        "nav": 0.4577
      },
      {
        "date": "2026-11-17",
        "nav": 0.4587
      },
      {
        "date": "2026-11-18",
        "nav": 0.4616
      },
      {
        "date": "2026-11-19",
        "nav": 0.4615
      },
      {
        "date": "2026-11-20",
        "nav": 0.459
      },
      {
        "date": "2026-11-23",
        "nav": 0.4566
      },
      {
        "date": "2026-11-24",
        "nav": 0.4603
      },
      {
        "date": "2026-11-25",
        "nav": 0.4502
      },
      {
        "date": "2026-11-26",
        "nav": 0.4489
      },
      {
        "date": "2026-11-27",
        "nav": 0.4648
      },
      {
        "date": "2026-11-30",
        "nav": 0.4713
      },
      {
        "date": "2026-12-01",
        "nav": 0.4644
      },
      {
        "date": "2026-12-02",
        "nav": 0.4657
      },
      {
        "date": "2026-12-03",
        "nav": 0.4647
      },
      {
        "date": "2026-12-04",
        "nav": 0.4585
      },
      {
        "date": "2026-12-07",
        "nav": 0.4571
      },
      {
        "date": "2026-12-08",
        "nav": 0.4602
      },
      {
        "date": "2026-12-09",
        "nav": 0.4605
      },
      {
        "date": "2026-12-10",
        "nav": 0.4618
      },
      {
        "date": "2026-12-11",
        "nav": 0.4545
      }
    ],
    "770001": [
      {
        "date": "2026-11-16",
        "nav": 1.2614
      },
      {
        "date": "2026-11-17",
        "nav": 1.2629
      },
      {
        "date": "2026-11-18",
        "nav": 1.2647
      },
      {
        "date": "2026-11-19",
        "nav": 1.2644
      },
      {
        "date": "2026-11-20",
        "nav": 1.263
      },
      {
        "date": "2026-11-23",
        "nav": 1.2579
      },
      {
        "date": "2026-11-24",
        "nav": 1.2557
      },
      {
        "date": "2026-11-25",
        "nav": 1.2476
      },
      {
        "date": "2026-11-26",
        "nav": 1.2518
      },
      {
        "date": "2026-11-27",
        "nav": 1.2616
      },
      {
        "date": "2026-11-30",
        "nav": 1.2685
      },
      {
        "date": "2026-12-01",
        "nav": 1.264
      },
      {
        "date": "2026-12-02",
        "nav": 1.2624
      },
      {
        "date": "2026-12-03",
        "nav": 1.26
      },
      {
        "date": "2026-12-04",
        "nav": 1.2532
      },
      {
        "date": "2026-12-07",
        "nav": 1.2562
      },
      {
        "date": "2026-12-08",
        "nav": 1.2603
      },
      {
        "date": "2026-12-09",
        "nav": 1.2596
      },
      {
        "date": "2026-12-10",
        "nav": 1.26
      },
      {
        "date": "2026-12-11",
        "nav": 1.2569
      }
    ],
    "762001": [
      {
        "date": "2026-11-16",
        "nav": 1.0577
      },
      {
        "date": "2026-11-17",
        "nav": 1.0638
      },
      {
        "date": "2026-11-18",
        "nav": 1.0634
      },
      {
        "date": "2026-11-19",
        "nav": 1.0599
      },
      {
        "date": "2026-11-20",
        "nav": 1.051
      },
      {
        "date": "2026-11-23",
        "nav": 1.0531
      },
      {
        "date": "2026-11-24",
        "nav": 1.0498
      },
      {
        "date": "2026-11-25",
        "nav": 1.0512
      },
      {
        "date": "2026-11-26",
        "nav": 1.0452
      },
      {
        "date": "2026-11-27",
        "nav": 1.0507
      },
      {
        "date": "2026-11-30",
        "nav": 1.0529
      },
      {
        "date": "2026-12-01",
        "nav": 1.0471
      },
      {
        "date": "2026-12-02",
        "nav": 1.0467
      },
      {
        "date": "2026-12-03",
        "nav": 1.0489
      },
      {
        "date": "2026-12-04",
        "nav": 1.0502
      },
      {
        "date": "2026-12-07",
        "nav": 1.0642
      },
      {
        "date": "2026-12-08",
        "nav": 1.0704
      },
      {
        "date": "2026-12-09",
        "nav": 1.0702
      },
      {
        "date": "2026-12-10",
        "nav": 1.078
      },
      {
        "date": "2026-12-11",
        "nav": 1.0834
      }
    ],
    "750005": [
      {
        "date": "2026-11-16",
        "nav": 1.168
      },
      {
        "date": "2026-11-17",
        "nav": 1.171
      },
      {
        "date": "2026-11-18",
        "nav": 1.1745
      },
      {
        "date": "2026-11-19",
        "nav": 1.1706
      },
      {
        "date": "2026-11-20",
        "nav": 1.1627
      },
      {
        "date": "2026-11-23",
        "nav": 1.1635
      },
      {
        "date": "2026-11-24",
        "nav": 1.1618
      },
      {
        "date": "2026-11-25",
        "nav": 1.1598
      },
      {
        "date": "2026-11-26",
        "nav": 1.1628
      },
      {
        "date": "2026-11-27",
        "nav": 1.1744
      },
      {
        "date": "2026-11-30",
        "nav": 1.1812
      },
      {
        "date": "2026-12-01",
        "nav": 1.1723
      },
      {
        "date": "2026-12-02",
        "nav": 1.1671
      },
      {
        "date": "2026-12-03",
        "nav": 1.1638
      },
      {
        "date": "2026-12-04",
        "nav": 1.1539
      },
      {
        "date": "2026-12-07",
        "nav": 1.1593
      },
      {
        "date": "2026-12-08",
        "nav": 1.1669
      },
      {
        "date": "2026-12-09",
        "nav": 1.1529
      },
      {
        "date": "2026-12-10",
        "nav": 1.16
      },
      {
        "date": "2026-12-11",
        "nav": 1.1638
      }
    ],
    "750001": [
      {
        "date": "2026-11-16",
        "nav": 2.628
      },
      {
        "date": "2026-11-17",
        "nav": 2.6013
      },
      {
        "date": "2026-11-18",
        "nav": 2.6187
      },
      {
        "date": "2026-11-19",
        "nav": 2.6355
      },
      {
        "date": "2026-11-20",
        "nav": 2.6049
      },
      {
        "date": "2026-11-23",
        "nav": 2.6417
      },
      {
        "date": "2026-11-24",
        "nav": 2.6419
      },
      {
        "date": "2026-11-25",
        "nav": 2.6131
      },
      {
        "date": "2026-11-26",
        "nav": 2.6362
      },
      {
        "date": "2026-11-27",
        "nav": 2.7684
      },
      {
        "date": "2026-11-30",
        "nav": 2.83
      },
      {
        "date": "2026-12-01",
        "nav": 2.7982
      },
      {
        "date": "2026-12-02",
        "nav": 2.8094
      },
      {
        "date": "2026-12-03",
        "nav": 2.7903
      },
      {
        "date": "2026-12-04",
        "nav": 2.7172
      },
      {
        "date": "2026-12-07",
        "nav": 2.6828
      },
      {
        "date": "2026-12-08",
        "nav": 2.7015
      },
      {
        "date": "2026-12-09",
        "nav": 2.6781
      },
      {
        "date": "2026-12-10",
        "nav": 2.6965
      },
      {
        "date": "2026-12-11",
        "nav": 2.6799
      }
    ],
    "740001": [
      {
        "date": "2026-11-16",
        "nav": 2.061
      },
      {
        "date": "2026-11-17",
        "nav": 2.031
      },
      {
        "date": "2026-11-18",
        "nav": 2.056
      },
      {
        "date": "2026-11-19",
        "nav": 2.063
      },
      {
        "date": "2026-11-20",
        "nav": 1.992
      },
      {
        "date": "2026-11-23",
        "nav": 2.032
      },
      {
        "date": "2026-11-24",
        "nav": 2.056
      },
      {
        "date": "2026-11-25",
        "nav": 1.986
      },
      {
        "date": "2026-11-26",
        "nav": 2.004
      },
      {
        "date": "2026-11-27",
        "nav": 2.235
      },
      {
        "date": "2026-11-30",
        "nav": 2.361
      },
      {
        "date": "2026-12-01",
        "nav": 2.297
      },
      {
        "date": "2026-12-02",
        "nav": 2.337
      },
      {
        "date": "2026-12-03",
        "nav": 2.31
      },
      {
        "date": "2026-12-04",
        "nav": 2.224
      },
      {
        "date": "2026-12-07",
        "nav": 2.158
      },
      {
        "date": "2026-12-08",
        "nav": 2.192
      },
      {
        "date": "2026-12-09",
        "nav": 2.182
      },
      {
        "date": "2026-12-10",
        "nav": 2.205
      },
      {
        "date": "2026-12-11",
        "nav": 2.165
      }
    ],
    "730002": [
      {
        "date": "2026-11-16",
        "nav": 1.602
      },
      {
        "date": "2026-11-17",
        "nav": 1.606
      },
      {
        "date": "2026-11-18",
        "nav": 1.6079
      },
      {
        "date": "2026-11-19",
        "nav": 1.6002
      },
      {
        "date": "2026-11-20",
        "nav": 1.6031
      },
      {
        "date": "2026-11-23",
        "nav": 1.592
      },
      {
        "date": "2026-11-24",
        "nav": 1.5871
      },
      {
        "date": "2026-11-25",
        "nav": 1.5854
      },
      {
        "date": "2026-11-26",
        "nav": 1.5923
      },
      {
        "date": "2026-11-27",
        "nav": 1.5848
      },
      {
        "date": "2026-11-30",
        "nav": 1.5764
      },
      {
        "date": "2026-12-01",
        "nav": 1.5868
      },
      {
        "date": "2026-12-02",
        "nav": 1.5791
      },
      {
        "date": "2026-12-03",
        "nav": 1.5783
      },
      {
        "date": "2026-12-04",
        "nav": 1.5841
      },
      {
        "date": "2026-12-07",
        "nav": 1.5942
      },
      {
        "date": "2026-12-08",
        "nav": 1.5915
      },
      {
        "date": "2026-12-09",
        "nav": 1.587
      },
      {
        "date": "2026-12-10",
        "nav": 1.5905
      },
      {
        "date": "2026-12-11",
        "nav": 1.5942
      }
    ],
    "730001": [
      {
        "date": "2026-11-16",
        "nav": 0.507
      },
      {
        "date": "2026-11-17",
        "nav": 0.4857
      },
      {
        "date": "2026-11-18",
        "nav": 0.4797
      },
      {
        "date": "2026-11-19",
        "nav": 0.4692
      },
      {
        "date": "2026-11-20",
        "nav": 0.4382
      },
      {
        "date": "2026-11-23",
        "nav": 0.4577
      },
      {
        "date": "2026-11-24",
        "nav": 0.4642
      },
      {
        "date": "2026-11-25",
        "nav": 0.4414
      },
      {
        "date": "2026-11-26",
        "nav": 0.4492
      },
      {
        "date": "2026-11-27",
        "nav": 0.4971
      },
      {
        "date": "2026-11-30",
        "nav": 0.5324
      },
      {
        "date": "2026-12-01",
        "nav": 0.5126
      },
      {
        "date": "2026-12-02",
        "nav": 0.5316
      },
      {
        "date": "2026-12-03",
        "nav": 0.5248
      },
      {
        "date": "2026-12-04",
        "nav": 0.4998
      },
      {
        "date": "2026-12-07",
        "nav": 0.4781
      },
      {
        "date": "2026-12-08",
        "nav": 0.5038
      },
      {
        "date": "2026-12-09",
        "nav": 0.5031
      },
      {
        "date": "2026-12-10",
        "nav": 0.5046
      },
      {
        "date": "2026-12-11",
        "nav": 0.5002
      }
    ],
    "720001": [
      {
        "date": "2026-11-16",
        "nav": 8.064
      },
      {
        "date": "2026-11-17",
        "nav": 7.858
      },
      {
        "date": "2026-11-18",
        "nav": 8.152
      },
      {
        "date": "2026-11-19",
        "nav": 8.199
      },
      {
        "date": "2026-11-20",
        "nav": 7.912
      },
      {
        "date": "2026-11-23",
        "nav": 8.208
      },
      {
        "date": "2026-11-24",
        "nav": 8.251
      },
      {
        "date": "2026-11-25",
        "nav": 8.063
      },
      {
        "date": "2026-11-26",
        "nav": 8.236
      },
      {
        "date": "2026-11-27",
        "nav": 9.196
      },
      {
        "date": "2026-11-30",
        "nav": 9.617
      },
      {
        "date": "2026-12-01",
        "nav": 9.42
      },
      {
        "date": "2026-12-02",
        "nav": 9.605
      },
      {
        "date": "2026-12-03",
        "nav": 9.574
      },
      {
        "date": "2026-12-04",
        "nav": 9.024
      },
      {
        "date": "2026-12-07",
        "nav": 8.619
      },
      {
        "date": "2026-12-08",
        "nav": 8.728
      },
      {
        "date": "2026-12-09",
        "nav": 8.578
      },
      {
        "date": "2026-12-10",
        "nav": 8.712
      },
      {
        "date": "2026-12-11",
        "nav": 8.559
      }
    ]
  },
  "fundPremium": [
    {
      "code": "671030",
      "name": "西部利得事件驱动股票A",
      "type": "股票型",
      "discount": -0.09,
      "nav": 3.9417,
      "price": 3.9417,
      "signal": "正常"
    },
    {
      "code": "580008",
      "name": "东吴新产业精选股票A",
      "type": "股票型",
      "discount": 0.18,
      "nav": 2.6485,
      "price": 2.6485,
      "signal": "正常"
    },
    {
      "code": "540010",
      "name": "汇丰晋信科技先锋股票",
      "type": "股票型",
      "discount": 0.28,
      "nav": 3.2984,
      "price": 3.2984,
      "signal": "正常"
    },
    {
      "code": "540009",
      "name": "汇丰晋信消费红利股票",
      "type": "股票型",
      "discount": -0.26,
      "nav": 0.8183,
      "price": 0.8183,
      "signal": "正常"
    },
    {
      "code": "540008",
      "name": "汇丰晋信低碳先锋股票A",
      "type": "股票型",
      "discount": -0.05,
      "nav": 1.7755,
      "price": 1.7755,
      "signal": "正常"
    },
    {
      "code": "540007",
      "name": "汇丰晋信中小盘股票",
      "type": "股票型",
      "discount": -0.23,
      "nav": 2.4921,
      "price": 2.4921,
      "signal": "正常"
    },
    {
      "code": "540006",
      "name": "汇丰晋信大盘股票A",
      "type": "股票型",
      "discount": -0.1,
      "nav": 5.2446,
      "price": 5.2446,
      "signal": "正常"
    },
    {
      "code": "519975",
      "name": "长信量化中小盘股票A",
      "type": "股票型",
      "discount": -0.08,
      "nav": 1.624,
      "price": 1.624,
      "signal": "正常"
    },
    {
      "code": "519965",
      "name": "长信量化多策略股票A",
      "type": "股票型",
      "discount": 0.01,
      "nav": 1.1053,
      "price": 1.1053,
      "signal": "正常"
    },
    {
      "code": "519935",
      "name": "长信创新驱动股票A",
      "type": "股票型",
      "discount": 0.11,
      "nav": 2.433,
      "price": 2.433,
      "signal": "正常"
    },
    {
      "code": "519714",
      "name": "交银消费新驱动股票A",
      "type": "股票型",
      "discount": -0.21,
      "nav": 1.234,
      "price": 1.234,
      "signal": "正常"
    },
    {
      "code": "519673",
      "name": "银河康乐股票A",
      "type": "股票型",
      "discount": -0.23,
      "nav": 2.122,
      "price": 2.122,
      "signal": "正常"
    },
    {
      "code": "519606",
      "name": "国泰金鑫股票A",
      "type": "股票型",
      "discount": 0.02,
      "nav": 1.3404,
      "price": 1.3404,
      "signal": "正常"
    },
    {
      "code": "519193",
      "name": "万家消费成长A",
      "type": "股票型",
      "discount": -0.17,
      "nav": 1.9584,
      "price": 1.9584,
      "signal": "正常"
    },
    {
      "code": "501219",
      "name": "华夏智胜先锋股票(LOF)A",
      "type": "股票型",
      "discount": -0.03,
      "nav": 1.4047,
      "price": 1.4047,
      "signal": "正常"
    },
    {
      "code": "501201",
      "name": "红土创新科技创新股票(LOF)A",
      "type": "股票型",
      "discount": 0.22,
      "nav": 1.3941,
      "price": 1.3941,
      "signal": "正常"
    },
    {
      "code": "450009",
      "name": "国富中小盘股票A",
      "type": "股票型",
      "discount": -0.15,
      "nav": 2.6385,
      "price": 2.6385,
      "signal": "正常"
    },
    {
      "code": "399011",
      "name": "中海医疗保健主题股票A",
      "type": "股票型",
      "discount": 0.01,
      "nav": 0.904,
      "price": 0.904,
      "signal": "正常"
    },
    {
      "code": "376510",
      "name": "摩根大盘蓝筹股票A",
      "type": "股票型",
      "discount": -0.15,
      "nav": 2.5193,
      "price": 2.5193,
      "signal": "正常"
    },
    {
      "code": "360001",
      "name": "光大量化股票A",
      "type": "股票型",
      "discount": -0.03,
      "nav": 1.1837,
      "price": 1.1837,
      "signal": "正常"
    }
  ],
  "fundRiskMetrics": [
    {
      "code": "671030",
      "name": "西部利得事件驱动股票A",
      "type": "股票型",
      "maxDrawdown": 2.78,
      "sharpe": -2.53,
      "calmar": -2.53
    },
    {
      "code": "580008",
      "name": "东吴新产业精选股票A",
      "type": "股票型",
      "maxDrawdown": 5.47,
      "sharpe": -5.18,
      "calmar": -5.18
    },
    {
      "code": "540010",
      "name": "汇丰晋信科技先锋股票",
      "type": "股票型",
      "maxDrawdown": 8.29,
      "sharpe": -4.14,
      "calmar": -4.14
    },
    {
      "code": "540009",
      "name": "汇丰晋信消费红利股票",
      "type": "股票型",
      "maxDrawdown": 7.65,
      "sharpe": 2.23,
      "calmar": 2.23
    },
    {
      "code": "540008",
      "name": "汇丰晋信低碳先锋股票A",
      "type": "股票型",
      "maxDrawdown": 1.56,
      "sharpe": -4.59,
      "calmar": -4.59
    },
    {
      "code": "540007",
      "name": "汇丰晋信中小盘股票",
      "type": "股票型",
      "maxDrawdown": 7.04,
      "sharpe": -1.36,
      "calmar": -1.36
    },
    {
      "code": "540006",
      "name": "汇丰晋信大盘股票A",
      "type": "股票型",
      "maxDrawdown": 2.9,
      "sharpe": -0.13,
      "calmar": -0.13
    },
    {
      "code": "519975",
      "name": "长信量化中小盘股票A",
      "type": "股票型",
      "maxDrawdown": 2.34,
      "sharpe": -2.74,
      "calmar": -2.74
    },
    {
      "code": "519965",
      "name": "长信量化多策略股票A",
      "type": "股票型",
      "maxDrawdown": 0.18,
      "sharpe": -3.56,
      "calmar": -3.56
    },
    {
      "code": "519935",
      "name": "长信创新驱动股票A",
      "type": "股票型",
      "maxDrawdown": 3.44,
      "sharpe": -3.94,
      "calmar": -3.94
    },
    {
      "code": "519714",
      "name": "交银消费新驱动股票A",
      "type": "股票型",
      "maxDrawdown": 6.21,
      "sharpe": 1.97,
      "calmar": 1.97
    },
    {
      "code": "519673",
      "name": "银河康乐股票A",
      "type": "股票型",
      "maxDrawdown": 6.96,
      "sharpe": -0.29,
      "calmar": -0.29
    },
    {
      "code": "519606",
      "name": "国泰金鑫股票A",
      "type": "股票型",
      "maxDrawdown": 0.58,
      "sharpe": -9.57,
      "calmar": -9.57
    },
    {
      "code": "519193",
      "name": "万家消费成长A",
      "type": "股票型",
      "maxDrawdown": 5.05,
      "sharpe": 1.0,
      "calmar": 1.0
    },
    {
      "code": "501219",
      "name": "华夏智胜先锋股票(LOF)A",
      "type": "股票型",
      "maxDrawdown": 0.89,
      "sharpe": -3.14,
      "calmar": -3.14
    },
    {
      "code": "501201",
      "name": "红土创新科技创新股票(LOF)A",
      "type": "股票型",
      "maxDrawdown": 6.46,
      "sharpe": -5.51,
      "calmar": -5.51
    },
    {
      "code": "450009",
      "name": "国富中小盘股票A",
      "type": "股票型",
      "maxDrawdown": 4.57,
      "sharpe": 0.34,
      "calmar": 0.34
    },
    {
      "code": "399011",
      "name": "中海医疗保健主题股票A",
      "type": "股票型",
      "maxDrawdown": 0.17,
      "sharpe": 1.14,
      "calmar": 1.14
    },
    {
      "code": "376510",
      "name": "摩根大盘蓝筹股票A",
      "type": "股票型",
      "maxDrawdown": 4.46,
      "sharpe": 1.31,
      "calmar": 1.31
    },
    {
      "code": "360001",
      "name": "光大量化股票A",
      "type": "股票型",
      "maxDrawdown": 0.96,
      "sharpe": -1.02,
      "calmar": -1.02
    }
  ],
  "news": [
    {
      "title": "财政部党组书记、部长蓝佛安12月11日主持召开党组会议，传达学习中央经济工作会议精神，研究财政部门贯彻落实工作。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "00:10",
      "impact": "neutral"
    },
    {
      "title": "12月11日，华为心声社区发布《同心聚力，智创未来》——华为副董事长、轮值董事长徐直军在“2026全球核心供应伙伴大会”上的致辞。徐直军透露，2026年华为经营稳健，规模有望突破历史最高值，超过万亿元人民币，整体好于预期。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "00:33",
      "impact": "neutral"
    },
    {
      "title": "2026年中央经济工作会议通稿中，“就业”一词出现了12次，去年是4次。但比次数更值得关注的，是“就业”出现的位置。在总体要求中，会议明确“把实施扩大内需战略和就业优先战略摆在突出位置”。扩大内需和就业优先，第一次被并列摆在明年经济工作的“前置项”。再看宏观政策。会议提出“要强化就业优先政策”。据新华社报道，这是中央经济工作会议首次在财政政策、货币政策后单独强调就业优先政策。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "09:41",
      "impact": "neutral"
    },
    {
      "title": "中央经济工作会议定调明年经济，其中一个重要部署，就是加快推进“六张网”规划建设，并提出引导金融机构加大对“六张网”建设等领域的支持力度。预计整个“十五五”期间，“六张网”投资总规模约26万亿元！这么大一笔投资，究竟要花到哪里？又会给我们的生活带来什么变化？“六张网”到底是什么先说“六张网”，分别是水网、新型电网、算力网、新一代通信网、城市地下管网和物流网。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "08:39",
      "impact": "neutral"
    },
    {
      "title": "原标题：财政部党组召开会议传达学习中央经济工作会议精神12月11日，财政部党组书记、部长蓝佛安主持召开党组会议，传达学习中央经济工作会议精神，研究财政部门贯彻落实工作。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "08:19",
      "impact": "neutral"
    },
    {
      "title": "作为世界第二大经济体，中国经济走向关乎着世界经济增长。2027年，中国经济怎么干？将给世界带来哪些机遇？12月9日至10日举行的中央经济工作会议，为国际社会提供了重要观察窗口。在这场被外界视为“中国年度经济政策风向标”的重要会议上，中共中央总书记、国家主席、中央军委主席习近平发表重要讲话，总结2026年经济工作，分析当前经济形势，部署2027年经济工作。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "08:06",
      "impact": "neutral"
    },
    {
      "title": "国家统计局12月11日发布数据显示，2026年全国粮食产量约1.44万亿斤，较上年增加149.4亿斤，增长1.0%，再次实现高位增产，连续3年保持在1.4万亿斤以上。习近平总书记强调：“越是面对风险挑战，越要稳住农业，越要确保粮食和重要副食品安全。”如何看待“十五五”时期的首次全年粮食丰收？从种粮人到产能根基，再到新质生产力，从这三个视角观察，不断筑牢粮食安全根基。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "07:54",
      "impact": "neutral"
    },
    {
      "title": "央视网消息（新闻联播）：记者12月12日从国家发展改革委了解到，明年将实施好积极有为的宏观政策，重点围绕扩内需稳就业、促改革惠民生等方面推出多项举措。具体包括，加快培育和激发内需潜力，2027年将扎实推进“两重”建设，加快推进“十五五”规划109项重大工程和“六张网”规划建设，全面系统推进老旧水库改造提升，高质量实施“两新”政策。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "07:54",
      "impact": "neutral"
    },
    {
      "title": "新华社福州12月12日电题：从“一线”放宽到“一线”放开平潭开放融合增加新动力新华社记者李慧颖、宓盈婷财政部、海关总署和税务总局11日联合发布通知，优化调整平潭综合实验区货物进出口税收政策，从2027年1月1日起，平潭主岛实施货物“一线”放开、“二线”管住的税收政策。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "07:53",
      "impact": "neutral"
    },
    {
      "title": "今年前11个月，广东外贸进出口达10.81万亿元，创历史同期新高，成为全国首个外贸规模超10万亿元省份，较去年同期增长25.7%，占全国进出口总值的21.7%，同比提升0.8个百分点。月度规模连续6个月超万亿元。有进出口实绩的外贸企业达21.1万家，同比增加30.9%。机电产品贸易占比超七成，先进制造业的产业链优势持续释放。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "07:44",
      "impact": "neutral"
    }
  ],
  "sentimentIndex": {
    "score": 46,
    "label": "中性",
    "upDownRatio": "2,029/1,985",
    "boardUpRatio": "0/0"
  },
  "capitalDecoder": [],
  "fundCompare": [],
  "dcaSimulator": [],
  "styleRadar": [],
  "recommendations": [],
  "technicals": [],
  "macros": [],
  "prevDayData": {}
};
