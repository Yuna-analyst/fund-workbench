// 基金分析工作台 - 数据层
// 数据源: 腾讯行情 + 东方财富公开API
// 自动生成于 2026-12-28 20:43:55
// 交易日数据, 仅供参考
window.fundData = {
  "updateTime": "2026-12-28 20:43 · 收市",
  "marketStatus": "closed",
  "dataSource": "腾讯行情 + 东方财富",
  "tradingDate": "2026-12-28",
  "indices": [
    {
      "name": "上证指数",
      "code": "000001",
      "value": 3553.67,
      "change": -4.07,
      "changePct": "-0.11%",
      "high": 3562.59,
      "low": 3545.27,
      "volume": 380010475.0,
      "amount": 520528460000.0
    },
    {
      "name": "深证成指",
      "code": "399001",
      "value": 10274.88,
      "change": -35.17,
      "changePct": "-0.34%",
      "high": 10343.61,
      "low": 10225.6,
      "volume": 456099394.0,
      "amount": 614082720000.0
    },
    {
      "name": "创业板指",
      "code": "399006",
      "value": 2194.4,
      "change": 5.07,
      "changePct": "+0.23%",
      "high": 2212.06,
      "low": 2169.23,
      "volume": 126144249.0,
      "amount": 275816280000.0
    },
    {
      "name": "科创50",
      "code": "000688",
      "value": 1212.07,
      "change": -22.55,
      "changePct": "-1.83%",
      "high": 1237.43,
      "low": 1208.5,
      "volume": 8145159.0,
      "amount": 61125310000.0
    },
    {
      "name": "沪深300",
      "code": "000300",
      "value": 3899.96,
      "change": -2.88,
      "changePct": "-0.07%",
      "high": 3906.31,
      "low": 3886.8,
      "volume": 140972791.0,
      "amount": 308338440000.0
    },
    {
      "name": "中证500",
      "code": "000905",
      "value": 6311.96,
      "change": -5.81,
      "changePct": "-0.09%",
      "high": 6351.98,
      "low": 6284.83,
      "volume": 126123262.0,
      "amount": 203000030000.0
    }
  ],
  "marketKPIs": {
    "totalAmount": {
      "val": "1.98万亿",
      "label": "成交额",
      "rawAmount": 1982891240000.0,
      "change": ""
    },
    "upDown": {
      "val": "2,705/1,647",
      "label": "涨/跌家数",
      "rawUp": 2705,
      "rawDown": 1647,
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
    "totalInflow": 11.6,
    "totalOutflow": 0,
    "netFlow": 11.6,
    "netFlowTrend": [
      2.32,
      4.64,
      6.96,
      9.28,
      11.6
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
      "name": "通信",
      "inflow": 4.46,
      "pct": 1.66
    },
    {
      "name": "银行",
      "inflow": 2.41,
      "pct": 0.22
    },
    {
      "name": "券商",
      "inflow": 1.45,
      "pct": 0.22
    },
    {
      "name": "军工",
      "inflow": 1.01,
      "pct": 0.75
    },
    {
      "name": "5G",
      "inflow": 0.95,
      "pct": 0.35
    },
    {
      "name": "煤炭",
      "inflow": 0.72,
      "pct": 0.33
    },
    {
      "name": "光伏",
      "inflow": 0.26,
      "pct": 0.33
    },
    {
      "name": "新能源",
      "inflow": 0.19,
      "pct": 0.45
    },
    {
      "name": "钢铁",
      "inflow": 0.14,
      "pct": 1.22
    },
    {
      "name": "基建",
      "inflow": 0.01,
      "pct": 0.53
    },
    {
      "name": "食品",
      "inflow": -0.04,
      "pct": -0.73
    },
    {
      "name": "计算机",
      "inflow": -0.04,
      "pct": -0.92
    },
    {
      "name": "家电",
      "inflow": -0.09,
      "pct": -0.93
    },
    {
      "name": "云计算",
      "inflow": -0.15,
      "pct": -1.02
    },
    {
      "name": "人工智能",
      "inflow": -0.16,
      "pct": -0.68
    },
    {
      "name": "新能源车",
      "inflow": -0.28,
      "pct": -0.73
    },
    {
      "name": "地产",
      "inflow": -0.34,
      "pct": -0.71
    },
    {
      "name": "有色",
      "inflow": -0.79,
      "pct": -1.01
    },
    {
      "name": "医药",
      "inflow": -0.85,
      "pct": -0.26
    },
    {
      "name": "白酒",
      "inflow": -1.24,
      "pct": -0.85
    }
  ],
  "sectors": [
    {
      "name": "通信",
      "code": "515880",
      "price": 0.368,
      "changePct": 1.66,
      "change": 0.006,
      "turnover": 14.88
    },
    {
      "name": "钢铁",
      "code": "515210",
      "price": 0.993,
      "changePct": 1.22,
      "change": 0.012,
      "turnover": 0.45
    },
    {
      "name": "军工",
      "code": "512660",
      "price": 0.941,
      "changePct": 0.75,
      "change": 0.007,
      "turnover": 3.36
    },
    {
      "name": "基建",
      "code": "516950",
      "price": 0.957,
      "changePct": 0.53,
      "change": 0.005,
      "turnover": 0.03
    },
    {
      "name": "新能源",
      "code": "516160",
      "price": 1.793,
      "changePct": 0.45,
      "change": 0.008,
      "turnover": 0.62
    },
    {
      "name": "5G",
      "code": "515050",
      "price": 0.569,
      "changePct": 0.35,
      "change": 0.002,
      "turnover": 3.16
    },
    {
      "name": "煤炭",
      "code": "515220",
      "price": 1.199,
      "changePct": 0.33,
      "change": 0.004,
      "turnover": 2.4
    },
    {
      "name": "光伏",
      "code": "515790",
      "price": 0.615,
      "changePct": 0.33,
      "change": 0.002,
      "turnover": 0.85
    },
    {
      "name": "券商",
      "code": "512000",
      "price": 0.459,
      "changePct": 0.22,
      "change": 0.001,
      "turnover": 4.82
    },
    {
      "name": "银行",
      "code": "512800",
      "price": 0.917,
      "changePct": 0.22,
      "change": 0.002,
      "turnover": 8.04
    },
    {
      "name": "医药",
      "code": "512010",
      "price": 0.38,
      "changePct": -0.26,
      "change": -0.001,
      "turnover": 2.82
    },
    {
      "name": "人工智能",
      "code": "515980",
      "price": 0.728,
      "changePct": -0.68,
      "change": -0.005,
      "turnover": 0.54
    },
    {
      "name": "地产",
      "code": "512200",
      "price": 0.982,
      "changePct": -0.71,
      "change": -0.007,
      "turnover": 1.13
    },
    {
      "name": "新能源车",
      "code": "515030",
      "price": 1.218,
      "changePct": -0.73,
      "change": -0.009,
      "turnover": 0.95
    },
    {
      "name": "食品",
      "code": "515710",
      "price": 0.542,
      "changePct": -0.73,
      "change": -0.004,
      "turnover": 0.14
    },
    {
      "name": "白酒",
      "code": "512690",
      "price": 0.467,
      "changePct": -0.85,
      "change": -0.004,
      "turnover": 4.13
    },
    {
      "name": "计算机",
      "code": "512720",
      "price": 0.964,
      "changePct": -0.92,
      "change": -0.009,
      "turnover": 0.13
    },
    {
      "name": "家电",
      "code": "159996",
      "price": 1.381,
      "changePct": -0.93,
      "change": -0.013,
      "turnover": 0.29
    },
    {
      "name": "有色",
      "code": "512400",
      "price": 1.28,
      "changePct": -1.01,
      "change": -0.013,
      "turnover": 2.65
    },
    {
      "name": "云计算",
      "code": "516510",
      "price": 1.354,
      "changePct": -1.02,
      "change": -0.014,
      "turnover": 0.51
    },
    {
      "name": "电子",
      "code": "515260",
      "price": 0.556,
      "changePct": -1.07,
      "change": -0.006,
      "turnover": 0.3
    },
    {
      "name": "创新药",
      "code": "159992",
      "price": 0.764,
      "changePct": -1.16,
      "change": -0.009,
      "turnover": 4.11
    },
    {
      "name": "医疗",
      "code": "512170",
      "price": 0.333,
      "changePct": -1.19,
      "change": -0.004,
      "turnover": 3.42
    },
    {
      "name": "游戏",
      "code": "516010",
      "price": 0.883,
      "changePct": -1.23,
      "change": -0.011,
      "turnover": 0.5
    },
    {
      "name": "半导体",
      "code": "512480",
      "price": 0.718,
      "changePct": -1.37,
      "change": -0.01,
      "turnover": 7.33
    },
    {
      "name": "传媒",
      "code": "512980",
      "price": 0.718,
      "changePct": -1.37,
      "change": -0.01,
      "turnover": 1.47
    },
    {
      "name": "农业",
      "code": "159825",
      "price": 0.702,
      "changePct": -1.4,
      "change": -0.01,
      "turnover": 0.38
    },
    {
      "name": "芯片",
      "code": "159995",
      "price": 0.776,
      "changePct": -1.65,
      "change": -0.013,
      "turnover": 3.8
    }
  ],
  "etfFlow": [
    {
      "name": "券商ETF",
      "code": "512000",
      "price": 0.459,
      "changePct": 0.22,
      "amount": 4.82,
      "netFlow": 1.2
    },
    {
      "name": "新能源ETF",
      "code": "516160",
      "price": 1.793,
      "changePct": 0.45,
      "amount": 0.62,
      "netFlow": 0.15
    },
    {
      "name": "医药ETF",
      "code": "512010",
      "price": 0.38,
      "changePct": -0.26,
      "amount": 2.82,
      "netFlow": -0.71
    },
    {
      "name": "沪深300ETF",
      "code": "159919",
      "price": 4.096,
      "changePct": -0.27,
      "amount": 7.3,
      "netFlow": -1.82
    },
    {
      "name": "半导体ETF",
      "code": "512480",
      "price": 0.718,
      "changePct": -1.37,
      "amount": 7.33,
      "netFlow": -1.83
    },
    {
      "name": "中证500ETF",
      "code": "510500",
      "price": 6.355,
      "changePct": -0.16,
      "amount": 12.84,
      "netFlow": -3.21
    },
    {
      "name": "上证50ETF",
      "code": "510050",
      "price": 2.817,
      "changePct": -0.32,
      "amount": 13.2,
      "netFlow": -3.3
    },
    {
      "name": "沪深300ETF",
      "code": "510310",
      "price": 3.861,
      "changePct": -0.21,
      "amount": 22.83,
      "netFlow": -5.71
    },
    {
      "name": "沪深300ETF",
      "code": "510300",
      "price": 3.971,
      "changePct": -0.18,
      "amount": 28.5,
      "netFlow": -7.12
    },
    {
      "name": "科创50ETF",
      "code": "588000",
      "price": 1.282,
      "changePct": -2.06,
      "amount": 61.65,
      "netFlow": -15.41
    }
  ],
  "nationalTeamETF": [
    {
      "name": "华泰柏瑞沪深300ETF",
      "code": "510300",
      "price": 3.971,
      "changePct": -0.18,
      "amount": 28.5,
      "share": "--",
      "shareChange": "--",
      "status": "正常"
    },
    {
      "name": "华夏上证50ETF",
      "code": "510050",
      "price": 2.817,
      "changePct": -0.32,
      "amount": 13.2,
      "share": "--",
      "shareChange": "--",
      "status": "正常"
    },
    {
      "name": "南方中证500ETF",
      "code": "510500",
      "price": 6.355,
      "changePct": -0.16,
      "amount": 12.84,
      "share": "--",
      "shareChange": "--",
      "status": "正常"
    },
    {
      "name": "嘉实沪深300ETF",
      "code": "159919",
      "price": 4.096,
      "changePct": -0.27,
      "amount": 7.3,
      "share": "--",
      "shareChange": "--",
      "status": "正常"
    },
    {
      "name": "易方达沪深300ETF",
      "code": "510310",
      "price": 3.861,
      "changePct": -0.21,
      "amount": 22.83,
      "share": "--",
      "shareChange": "--",
      "status": "正常"
    }
  ],
  "sectorCrowding": [
    {
      "name": "通信",
      "turnover": 14.88,
      "percentile": 55,
      "level": "中",
      "status": "适中"
    },
    {
      "name": "钢铁",
      "turnover": 0.45,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "军工",
      "turnover": 3.36,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "基建",
      "turnover": 0.03,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "新能源",
      "turnover": 0.62,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "5G",
      "turnover": 3.16,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "煤炭",
      "turnover": 2.4,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "光伏",
      "turnover": 0.85,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "券商",
      "turnover": 4.82,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "银行",
      "turnover": 8.04,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "医药",
      "turnover": 2.82,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "人工智能",
      "turnover": 0.54,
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
      "name": "新能源车",
      "turnover": 0.95,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "食品",
      "turnover": 0.14,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "白酒",
      "turnover": 4.13,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "计算机",
      "turnover": 0.13,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "家电",
      "turnover": 0.29,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "有色",
      "turnover": 2.65,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "云计算",
      "turnover": 0.51,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    }
  ],
  "funds": [
    {
      "code": "671030",
      "name": "西部利得事件驱动股票A",
      "type": "股票型",
      "nav": 3.902,
      "ret1w": -2.27,
      "ret1m": -5.42,
      "ret3m": 5.39,
      "ret6m": -12.7,
      "ret1y": -22.0,
      "ret2y": -1.93,
      "ret3y": 59.31
    },
    {
      "code": "580008",
      "name": "东吴新产业精选股票A",
      "type": "股票型",
      "nav": 2.0305,
      "ret1w": -1.32,
      "ret1m": -10.59,
      "ret3m": -15.3,
      "ret6m": -37.19,
      "ret1y": -51.36,
      "ret2y": -39.01,
      "ret3y": -12.12
    },
    {
      "code": "540010",
      "name": "汇丰晋信科技先锋股票",
      "type": "股票型",
      "nav": 2.9005,
      "ret1w": 2.12,
      "ret1m": -16.26,
      "ret3m": -16.49,
      "ret6m": -48.01,
      "ret1y": -56.99,
      "ret2y": -22.32,
      "ret3y": 45.97
    },
    {
      "code": "540009",
      "name": "汇丰晋信消费红利股票",
      "type": "股票型",
      "nav": 0.7958,
      "ret1w": -0.85,
      "ret1m": -0.7,
      "ret3m": 4.63,
      "ret6m": 14.95,
      "ret1y": 25.54,
      "ret2y": -0.04,
      "ret3y": 3.34
    },
    {
      "code": "540008",
      "name": "汇丰晋信低碳先锋股票A",
      "type": "股票型",
      "nav": 1.7547,
      "ret1w": 0.85,
      "ret1m": -4.22,
      "ret3m": -3.24,
      "ret6m": -9.36,
      "ret1y": -23.62,
      "ret2y": -38.25,
      "ret3y": -23.22
    },
    {
      "code": "540007",
      "name": "汇丰晋信中小盘股票",
      "type": "股票型",
      "nav": 2.391,
      "ret1w": 0.17,
      "ret1m": -4.21,
      "ret3m": -1.26,
      "ret6m": -9.37,
      "ret1y": -14.76,
      "ret2y": -33.42,
      "ret3y": -0.71
    },
    {
      "code": "540006",
      "name": "汇丰晋信大盘股票A",
      "type": "股票型",
      "nav": 5.2765,
      "ret1w": 0.11,
      "ret1m": -0.05,
      "ret3m": -0.78,
      "ret6m": 0.95,
      "ret1y": 5.21,
      "ret2y": -3.54,
      "ret3y": 28.75
    },
    {
      "code": "519975",
      "name": "长信量化中小盘股票A",
      "type": "股票型",
      "nav": 1.637,
      "ret1w": 0.24,
      "ret1m": -2.5,
      "ret3m": 3.8,
      "ret6m": -13.34,
      "ret1y": -24.0,
      "ret2y": -12.04,
      "ret3y": 18.19
    },
    {
      "code": "519965",
      "name": "长信量化多策略股票A",
      "type": "股票型",
      "nav": 1.0734,
      "ret1w": 0.36,
      "ret1m": -4.08,
      "ret3m": -3.08,
      "ret6m": -17.0,
      "ret1y": -27.1,
      "ret2y": -16.32,
      "ret3y": 0.99
    },
    {
      "code": "519935",
      "name": "长信创新驱动股票A",
      "type": "股票型",
      "nav": 2.414,
      "ret1w": 0.25,
      "ret1m": -3.9,
      "ret3m": -3.44,
      "ret6m": -24.89,
      "ret1y": -42.41,
      "ret2y": 0.0,
      "ret3y": 88.3
    },
    {
      "code": "519714",
      "name": "交银消费新驱动股票A",
      "type": "股票型",
      "nav": 1.214,
      "ret1w": -0.57,
      "ret1m": -0.82,
      "ret3m": 5.02,
      "ret6m": 12.3,
      "ret1y": 23.75,
      "ret2y": -0.9,
      "ret3y": -5.16
    },
    {
      "code": "519673",
      "name": "银河康乐股票A",
      "type": "股票型",
      "nav": 2.071,
      "ret1w": -1.29,
      "ret1m": -5.74,
      "ret3m": 0.93,
      "ret6m": -14.1,
      "ret1y": -4.52,
      "ret2y": -15.4,
      "ret3y": -2.08
    },
    {
      "code": "519606",
      "name": "国泰金鑫股票A",
      "type": "股票型",
      "nav": 1.1873,
      "ret1w": 0.24,
      "ret1m": -10.29,
      "ret3m": -7.1,
      "ret6m": -27.74,
      "ret1y": -52.35,
      "ret2y": -61.67,
      "ret3y": -41.56
    },
    {
      "code": "519193",
      "name": "万家消费成长A",
      "type": "股票型",
      "nav": 1.9127,
      "ret1w": -0.45,
      "ret1m": -0.51,
      "ret3m": 2.32,
      "ret6m": 2.86,
      "ret1y": 4.09,
      "ret2y": -4.4,
      "ret3y": -1.12
    },
    {
      "code": "501219",
      "name": "华夏智胜先锋股票(LOF)A",
      "type": "股票型",
      "nav": 1.3657,
      "ret1w": 0.17,
      "ret1m": -4.41,
      "ret3m": -0.28,
      "ret6m": -15.9,
      "ret1y": -23.56,
      "ret2y": -14.78,
      "ret3y": 14.27
    },
    {
      "code": "501201",
      "name": "红土创新科技创新股票(LOF)A",
      "type": "股票型",
      "nav": 1.2577,
      "ret1w": 0.14,
      "ret1m": -11.27,
      "ret3m": -9.97,
      "ret6m": -43.32,
      "ret1y": -63.31,
      "ret2y": -18.55,
      "ret3y": 29.35
    },
    {
      "code": "450009",
      "name": "国富中小盘股票A",
      "type": "股票型",
      "nav": 2.649,
      "ret1w": -0.05,
      "ret1m": 0.43,
      "ret3m": 3.55,
      "ret6m": 2.88,
      "ret1y": 12.81,
      "ret2y": -1.58,
      "ret3y": 8.34
    },
    {
      "code": "399011",
      "name": "中海医疗保健主题股票A",
      "type": "股票型",
      "nav": 0.87,
      "ret1w": -1.47,
      "ret1m": -5.23,
      "ret3m": -4.29,
      "ret6m": -13.52,
      "ret1y": -4.29,
      "ret2y": -14.87,
      "ret3y": -15.45
    },
    {
      "code": "376510",
      "name": "摩根大盘蓝筹股票A",
      "type": "股票型",
      "nav": 2.5362,
      "ret1w": 0.0,
      "ret1m": 2.03,
      "ret3m": 5.07,
      "ret6m": 12.33,
      "ret1y": 17.69,
      "ret2y": 4.35,
      "ret3y": 16.92
    },
    {
      "code": "360001",
      "name": "光大量化股票A",
      "type": "股票型",
      "nav": 1.1469,
      "ret1w": -0.19,
      "ret1m": -3.57,
      "ret3m": -1.37,
      "ret6m": -10.84,
      "ret1y": -10.19,
      "ret2y": -4.87,
      "ret3y": 27.29
    },
    {
      "code": "970185",
      "name": "招商资管核心优势混合C",
      "type": "混合型",
      "nav": 0.915,
      "ret1w": -0.37,
      "ret1m": -6.3,
      "ret3m": -3.85,
      "ret6m": -22.75,
      "ret1y": -37.56,
      "ret2y": -24.15,
      "ret3y": -3.09
    },
    {
      "code": "970184",
      "name": "招商资管核心优势混合A",
      "type": "混合型",
      "nav": 0.9746,
      "ret1w": -0.37,
      "ret1m": -6.29,
      "ret3m": -3.81,
      "ret6m": -22.66,
      "ret1y": -37.43,
      "ret2y": -23.86,
      "ret3y": -2.32
    },
    {
      "code": "970121",
      "name": "兴证资管金麒麟恒睿致远一年持有期混合C",
      "type": "混合型",
      "nav": 1.0242,
      "ret1w": -0.08,
      "ret1m": -0.24,
      "ret3m": -0.28,
      "ret6m": -3.92,
      "ret1y": -7.69,
      "ret2y": -5.03,
      "ret3y": -1.37
    },
    {
      "code": "970119",
      "name": "兴证资管金麒麟恒睿致远一年持有期混合A",
      "type": "混合型",
      "nav": 1.0008,
      "ret1w": -0.07,
      "ret1m": -0.23,
      "ret3m": -0.23,
      "ret6m": -3.77,
      "ret1y": -7.4,
      "ret2y": -4.46,
      "ret3y": -0.17
    },
    {
      "code": "970069",
      "name": "兴证资管金麒麟消费升级混合C",
      "type": "混合型",
      "nav": 0.7109,
      "ret1w": -0.41,
      "ret1m": 0.79,
      "ret3m": 3.27,
      "ret6m": 2.13,
      "ret1y": 0.3,
      "ret2y": -12.5,
      "ret3y": 0.45
    },
    {
      "code": "970067",
      "name": "兴证资管金麒麟消费升级混合A",
      "type": "混合型",
      "nav": 0.7301,
      "ret1w": -0.4,
      "ret1m": 0.8,
      "ret3m": 3.31,
      "ret6m": 2.27,
      "ret1y": 0.56,
      "ret2y": -12.06,
      "ret3y": 1.47
    },
    {
      "code": "959991",
      "name": "兴证资管金麒麟领先优势一年持有期混合A",
      "type": "混合型",
      "nav": 1.8168,
      "ret1w": 0.16,
      "ret1m": -7.84,
      "ret3m": -10.95,
      "ret6m": -31.98,
      "ret1y": -47.95,
      "ret2y": -12.93,
      "ret3y": 58.35
    },
    {
      "code": "952099",
      "name": "国泰海通君得鑫两年持有混合C",
      "type": "混合型",
      "nav": 2.1931,
      "ret1w": -0.98,
      "ret1m": -4.18,
      "ret3m": -2.31,
      "ret6m": -10.13,
      "ret1y": -18.11,
      "ret2y": -1.15,
      "ret3y": 40.04
    },
    {
      "code": "952035",
      "name": "国泰海通君得诚混合",
      "type": "混合型",
      "nav": 0.6797,
      "ret1w": -0.83,
      "ret1m": -3.26,
      "ret3m": -0.69,
      "ret6m": -4.33,
      "ret1y": -16.61,
      "ret2y": -19.06,
      "ret3y": -4.23
    },
    {
      "code": "952004",
      "name": "国泰海通君得明混合A",
      "type": "混合型",
      "nav": 3.7164,
      "ret1w": -0.96,
      "ret1m": -4.72,
      "ret3m": -3.59,
      "ret6m": -10.4,
      "ret1y": -23.96,
      "ret2y": 15.63,
      "ret3y": 74.05
    },
    {
      "code": "881007",
      "name": "招商资管智远成长混合C",
      "type": "混合型",
      "nav": 0.4247,
      "ret1w": -0.31,
      "ret1m": -3.01,
      "ret3m": -6.8,
      "ret6m": -14.53,
      "ret1y": -32.76,
      "ret2y": -10.1,
      "ret3y": 12.86
    },
    {
      "code": "880007",
      "name": "招商资管智远成长混合A",
      "type": "混合型",
      "nav": 0.4334,
      "ret1w": -0.3,
      "ret1m": -3.0,
      "ret3m": -6.76,
      "ret6m": -14.45,
      "ret1y": -32.62,
      "ret2y": -9.73,
      "ret3y": 13.78
    },
    {
      "code": "770001",
      "name": "德邦优化A",
      "type": "混合型",
      "nav": 1.2539,
      "ret1w": 0.16,
      "ret1m": -0.35,
      "ret3m": -0.61,
      "ret6m": -0.94,
      "ret1y": 1.15,
      "ret2y": -2.7,
      "ret3y": -1.62
    },
    {
      "code": "762001",
      "name": "国金国鑫发起A",
      "type": "混合型",
      "nav": 1.0687,
      "ret1w": -0.28,
      "ret1m": -0.27,
      "ret3m": 1.71,
      "ret6m": -2.92,
      "ret1y": -3.82,
      "ret2y": -9.91,
      "ret3y": 2.37
    },
    {
      "code": "750005",
      "name": "安信平稳增长混合A",
      "type": "混合型",
      "nav": 1.1617,
      "ret1w": -0.15,
      "ret1m": -0.93,
      "ret3m": -1.08,
      "ret6m": -11.82,
      "ret1y": -30.55,
      "ret2y": -22.35,
      "ret3y": -18.73
    },
    {
      "code": "750001",
      "name": "安信灵活配置混合A",
      "type": "混合型",
      "nav": 2.6207,
      "ret1w": 0.15,
      "ret1m": -3.77,
      "ret3m": -5.34,
      "ret6m": -10.35,
      "ret1y": -9.76,
      "ret2y": -9.29,
      "ret3y": 21.37
    },
    {
      "code": "740001",
      "name": "长安宏观策略混合A",
      "type": "混合型",
      "nav": 2.022,
      "ret1w": 0.0,
      "ret1m": -7.46,
      "ret3m": -9.53,
      "ret6m": -35.89,
      "ret1y": -57.77,
      "ret2y": -17.4,
      "ret3y": 62.15
    },
    {
      "code": "730002",
      "name": "方正富邦红利精选混合A",
      "type": "混合型",
      "nav": 1.6229,
      "ret1w": 0.48,
      "ret1m": 2.54,
      "ret3m": 2.4,
      "ret6m": 8.36,
      "ret1y": 17.65,
      "ret2y": 10.61,
      "ret3y": 8.77
    },
    {
      "code": "730001",
      "name": "方正富邦创新动力混合A",
      "type": "混合型",
      "nav": 0.4684,
      "ret1w": -0.04,
      "ret1m": -7.72,
      "ret3m": -5.77,
      "ret6m": -20.41,
      "ret1y": -44.35,
      "ret2y": -22.54,
      "ret3y": -21.22
    },
    {
      "code": "720001",
      "name": "财通价值动量混合A",
      "type": "混合型",
      "nav": 7.759,
      "ret1w": 1.78,
      "ret1m": -11.26,
      "ret3m": -15.63,
      "ret6m": -43.15,
      "ret1y": -59.08,
      "ret2y": -7.52,
      "ret3y": 64.35
    },
    {
      "code": "970205",
      "name": "兴证资管金麒麟兴享增利六个月持有期债券C",
      "type": "债券型",
      "nav": 1.0384,
      "ret1w": 0.01,
      "ret1m": -0.33,
      "ret3m": -0.58,
      "ret6m": -2.12,
      "ret1y": -4.37,
      "ret2y": -2.02,
      "ret3y": 0.41
    },
    {
      "code": "970204",
      "name": "兴证资管金麒麟兴享增利六个月持有期债券A",
      "type": "债券型",
      "nav": 1.0861,
      "ret1w": 0.01,
      "ret1m": -0.33,
      "ret3m": -0.57,
      "ret6m": -2.1,
      "ret1y": -4.29,
      "ret2y": -1.83,
      "ret3y": 1.0
    },
    {
      "code": "970182",
      "name": "招商资管招朝鑫中短债债券C",
      "type": "债券型",
      "nav": 1.0683,
      "ret1w": 0.03,
      "ret1m": 0.06,
      "ret3m": 0.21,
      "ret6m": 0.22,
      "ret1y": 0.6,
      "ret2y": 1.44,
      "ret3y": 2.29
    },
    {
      "code": "970170",
      "name": "兴证资管金麒麟悦享添利30天滚动持有债券C",
      "type": "债券型",
      "nav": 1.1026,
      "ret1w": 0.01,
      "ret1m": 0.05,
      "ret3m": 0.13,
      "ret6m": 0.23,
      "ret1y": 0.57,
      "ret2y": 1.43,
      "ret3y": 3.48
    },
    {
      "code": "970168",
      "name": "兴证资管金麒麟悦享添利30天滚动持有债券A",
      "type": "债券型",
      "nav": 1.1127,
      "ret1w": 0.01,
      "ret1m": 0.04,
      "ret3m": 0.14,
      "ret6m": 0.28,
      "ret1y": 0.68,
      "ret2y": 1.63,
      "ret3y": 3.9
    },
    {
      "code": "970166",
      "name": "招商资管增益添彩一个月持有期中短债债券C",
      "type": "债券型",
      "nav": 1.0803,
      "ret1w": 0.03,
      "ret1m": 0.02,
      "ret3m": 0.23,
      "ret6m": 0.33,
      "ret1y": 0.66,
      "ret2y": 1.42,
      "ret3y": 2.1
    },
    {
      "code": "970165",
      "name": "招商资管增益添彩一个月持有期中短债债券A",
      "type": "债券型",
      "nav": 1.0959,
      "ret1w": 0.04,
      "ret1m": 0.03,
      "ret3m": 0.27,
      "ret6m": 0.4,
      "ret1y": 0.82,
      "ret2y": 1.74,
      "ret3y": 2.75
    },
    {
      "code": "952320",
      "name": "国泰海通君得盈债券C",
      "type": "债券型",
      "nav": 0.9895,
      "ret1w": 0.09,
      "ret1m": -1.13,
      "ret3m": -0.71,
      "ret6m": -5.76,
      "ret1y": -10.57,
      "ret2y": -3.52,
      "ret3y": 1.35
    },
    {
      "code": "952024",
      "name": "国泰海通君得盛债券A",
      "type": "债券型",
      "nav": 1.1348,
      "ret1w": 0.08,
      "ret1m": -1.64,
      "ret3m": -0.68,
      "ret6m": -6.15,
      "ret1y": -10.54,
      "ret2y": -6.2,
      "ret3y": -4.22
    },
    {
      "code": "952020",
      "name": "国泰海通君得盈债券A",
      "type": "债券型",
      "nav": 0.997,
      "ret1w": 0.09,
      "ret1m": -1.12,
      "ret3m": -0.68,
      "ret6m": -5.67,
      "ret1y": -10.4,
      "ret2y": -3.14,
      "ret3y": 2.17
    },
    {
      "code": "952001",
      "name": "国泰海通君得利短债A",
      "type": "债券型",
      "nav": 1.0443,
      "ret1w": 0.01,
      "ret1m": 0.03,
      "ret3m": 0.08,
      "ret6m": 0.06,
      "ret1y": 0.48,
      "ret2y": 1.44,
      "ret3y": 3.05
    },
    {
      "code": "890011",
      "name": "长江聚利债券型A",
      "type": "债券型",
      "nav": 1.0843,
      "ret1w": -0.13,
      "ret1m": -0.72,
      "ret3m": -0.98,
      "ret6m": -6.49,
      "ret1y": -10.01,
      "ret2y": -9.17,
      "ret3y": -2.6
    },
    {
      "code": "890005",
      "name": "长江尊利债券A",
      "type": "债券型",
      "nav": 1.1987,
      "ret1w": -0.03,
      "ret1m": -0.12,
      "ret3m": 0.02,
      "ret6m": -0.27,
      "ret1y": -2.05,
      "ret2y": -0.19,
      "ret3y": 8.34
    },
    {
      "code": "881013",
      "name": "招商资管智远增利债券C",
      "type": "债券型",
      "nav": 1.1126,
      "ret1w": 0.0,
      "ret1m": -0.71,
      "ret3m": -0.14,
      "ret6m": -1.7,
      "ret1y": -4.8,
      "ret2y": -0.59,
      "ret3y": 5.3
    },
    {
      "code": "881012",
      "name": "招商资管智远增利债券A",
      "type": "债券型",
      "nav": 1.1839,
      "ret1w": 0.01,
      "ret1m": -0.7,
      "ret3m": -0.11,
      "ret6m": -1.6,
      "ret1y": -4.61,
      "ret2y": -0.19,
      "ret3y": 6.19
    },
    {
      "code": "539002",
      "name": "建信新兴市场混合(QDII)A",
      "type": "QDII",
      "nav": 1.774,
      "ret1w": -0.06,
      "ret1m": -4.06,
      "ret3m": 9.24,
      "ret6m": -29.18,
      "ret1y": -34.3,
      "ret2y": 23.88,
      "ret3y": 69.44
    },
    {
      "code": "519696",
      "name": "交银环球精选混合(QDII)A",
      "type": "QDII",
      "nav": 2.878,
      "ret1w": -0.06,
      "ret1m": 1.4,
      "ret3m": 4.07,
      "ret6m": -4.56,
      "ret1y": 0.13,
      "ret2y": 2.62,
      "ret3y": 22.56
    },
    {
      "code": "519601",
      "name": "海富通中国海外混合",
      "type": "QDII",
      "nav": 1.6139,
      "ret1w": -0.05,
      "ret1m": 0.86,
      "ret3m": 4.45,
      "ret6m": -10.64,
      "ret1y": -24.77,
      "ret2y": -11.96,
      "ret3y": 15.43
    },
    {
      "code": "501312",
      "name": "华宝海外科技股票(QDII-LOF)A",
      "type": "QDII",
      "nav": 2.1657,
      "ret1w": -0.06,
      "ret1m": -0.52,
      "ret3m": 10.3,
      "ret6m": -13.93,
      "ret1y": -7.79,
      "ret2y": 5.62,
      "ret3y": 28.84
    },
    {
      "code": "501300",
      "name": "海富通美元债(QDII)人民币",
      "type": "QDII",
      "nav": 0.9208,
      "ret1w": -0.04,
      "ret1m": -0.29,
      "ret3m": -0.78,
      "ret6m": 0.49,
      "ret1y": -2.87,
      "ret2y": -5.32,
      "ret3y": -2.62
    },
    {
      "code": "501226",
      "name": "长城全球新能源车股票发起式(QDII)A",
      "type": "QDII",
      "nav": 2.1422,
      "ret1w": -0.08,
      "ret1m": -0.32,
      "ret3m": 3.99,
      "ret6m": -21.63,
      "ret1y": -29.87,
      "ret2y": 9.15,
      "ret3y": 38.5
    },
    {
      "code": "486002",
      "name": "工银全球精选股票(QDII)",
      "type": "QDII",
      "nav": 4.259,
      "ret1w": -0.07,
      "ret1m": 1.43,
      "ret3m": 2.63,
      "ret6m": -6.4,
      "ret1y": -7.55,
      "ret2y": -4.57,
      "ret3y": 6.24
    },
    {
      "code": "460010",
      "name": "华泰柏瑞亚洲领导企业混合",
      "type": "QDII",
      "nav": 0.761,
      "ret1w": 0.0,
      "ret1m": -0.65,
      "ret3m": 11.26,
      "ret6m": -20.98,
      "ret1y": -21.22,
      "ret2y": -30.12,
      "ret3y": -15.82
    },
    {
      "code": "457001",
      "name": "国富亚洲机会股票(QDII)A",
      "type": "QDII",
      "nav": 2.0938,
      "ret1w": -0.19,
      "ret1m": -3.0,
      "ret3m": 6.85,
      "ret6m": -29.59,
      "ret1y": -36.56,
      "ret2y": 17.59,
      "ret3y": 76.26
    },
    {
      "code": "378546",
      "name": "摩根全球天然资源混合(QDII)A",
      "type": "QDII",
      "nav": 1.4133,
      "ret1w": -0.05,
      "ret1m": 2.38,
      "ret3m": 4.31,
      "ret6m": -9.89,
      "ret1y": 1.99,
      "ret2y": 6.12,
      "ret3y": 47.56
    },
    {
      "code": "378006",
      "name": "摩根全球新兴市场混合(QDII)A",
      "type": "QDII",
      "nav": 1.4861,
      "ret1w": -0.06,
      "ret1m": 1.18,
      "ret3m": 4.21,
      "ret6m": -15.65,
      "ret1y": -14.78,
      "ret2y": 3.68,
      "ret3y": 33.47
    },
    {
      "code": "377016",
      "name": "摩根亚太优势混合(QDII)A",
      "type": "QDII",
      "nav": 1.1194,
      "ret1w": -0.05,
      "ret1m": 1.41,
      "ret3m": 3.55,
      "ret6m": -14.72,
      "ret1y": -17.29,
      "ret2y": -4.03,
      "ret3y": 15.82
    },
    {
      "code": "320017",
      "name": "诺安全球收益不动产(QDII)A",
      "type": "QDII",
      "nav": 1.328,
      "ret1w": -0.08,
      "ret1m": 2.63,
      "ret3m": 3.67,
      "ret6m": 7.53,
      "ret1y": -0.15,
      "ret2y": 9.66,
      "ret3y": -0.67
    },
    {
      "code": "320013",
      "name": "诺安全球黄金(QDII-FOF)A",
      "type": "QDII",
      "nav": 1.722,
      "ret1w": -0.06,
      "ret1m": -1.03,
      "ret3m": 2.26,
      "ret6m": -15.17,
      "ret1y": -11.74,
      "ret2y": -22.71,
      "ret3y": 22.56
    },
    {
      "code": "270023",
      "name": "广发全球精选股票(QDII)人民币A",
      "type": "QDII",
      "nav": 5.1879,
      "ret1w": -0.25,
      "ret1m": -0.96,
      "ret3m": 6.96,
      "ret6m": -19.77,
      "ret1y": -31.2,
      "ret2y": 9.5,
      "ret3y": 28.02
    },
    {
      "code": "952303",
      "name": "国泰海通中债1-3年政金债C",
      "type": "指数型",
      "nav": 1.0172,
      "ret1w": 0.04,
      "ret1m": 0.12,
      "ret3m": 0.53,
      "ret6m": 0.72,
      "ret1y": 1.24,
      "ret2y": 2.72,
      "ret3y": 3.14
    },
    {
      "code": "952003",
      "name": "国泰海通中债1-3年政金债A",
      "type": "指数型",
      "nav": 1.0049,
      "ret1w": 0.04,
      "ret1m": 0.12,
      "ret3m": 0.54,
      "ret6m": 0.74,
      "ret1y": 1.26,
      "ret2y": 2.79,
      "ret3y": 3.31
    },
    {
      "code": "740101",
      "name": "长安沪深300非周期A",
      "type": "指数型",
      "nav": 1.155,
      "ret1w": -0.26,
      "ret1m": -3.75,
      "ret3m": -5.17,
      "ret6m": -13.87,
      "ret1y": -26.39,
      "ret2y": -19.12,
      "ret3y": -6.1
    },
    {
      "code": "700002",
      "name": "平安深证300指数增强",
      "type": "指数型",
      "nav": 2.114,
      "ret1w": -0.14,
      "ret1m": -4.99,
      "ret3m": -4.95,
      "ret6m": -20.2,
      "ret1y": -32.59,
      "ret2y": -23.07,
      "ret3y": -0.56
    },
    {
      "code": "690008",
      "name": "民生中证内地资源主题指数A",
      "type": "指数型",
      "nav": 1.3684,
      "ret1w": -0.12,
      "ret1m": -1.33,
      "ret3m": -0.09,
      "ret6m": -11.7,
      "ret1y": -16.37,
      "ret2y": -15.36,
      "ret3y": 31.32
    },
    {
      "code": "673101",
      "name": "西部利得沪深300指数C",
      "type": "指数型",
      "nav": 1.7924,
      "ret1w": 0.25,
      "ret1m": -1.69,
      "ret3m": -2.62,
      "ret6m": -12.59,
      "ret1y": -20.19,
      "ret2y": -10.56,
      "ret3y": 4.05
    },
    {
      "code": "673100",
      "name": "西部利得沪深300指数A",
      "type": "指数型",
      "nav": 1.8461,
      "ret1w": 0.25,
      "ret1m": -1.68,
      "ret3m": -2.59,
      "ret6m": -12.5,
      "ret1y": -20.02,
      "ret2y": -10.2,
      "ret3y": 4.89
    },
    {
      "code": "660011",
      "name": "农银中证500指数A",
      "type": "指数型",
      "nav": 1.6486,
      "ret1w": -0.07,
      "ret1m": -3.75,
      "ret3m": 0.13,
      "ret6m": -13.93,
      "ret1y": -26.18,
      "ret2y": -14.05,
      "ret3y": 8.37
    },
    {
      "code": "660008",
      "name": "农银沪深300指数A",
      "type": "指数型",
      "nav": 1.5401,
      "ret1w": -0.08,
      "ret1m": -2.09,
      "ret3m": -3.82,
      "ret6m": -9.51,
      "ret1y": -18.31,
      "ret2y": -14.3,
      "ret3y": 0.81
    },
    {
      "code": "590007",
      "name": "中邮中证500指数增强A",
      "type": "指数型",
      "nav": 1.4083,
      "ret1w": 0.06,
      "ret1m": -3.32,
      "ret3m": 0.35,
      "ret6m": -7.59,
      "ret1y": -12.45,
      "ret2y": -7.96,
      "ret3y": 16.35
    },
    {
      "code": "585001",
      "name": "东吴中证新兴指数",
      "type": "指数型",
      "nav": 1.3786,
      "ret1w": -0.18,
      "ret1m": -6.33,
      "ret3m": -9.65,
      "ret6m": -24.77,
      "ret1y": -41.54,
      "ret2y": -24.32,
      "ret3y": -0.93
    },
    {
      "code": "540012",
      "name": "汇丰晋信恒生龙头指数A",
      "type": "指数型",
      "nav": 1.9793,
      "ret1w": -0.08,
      "ret1m": -0.2,
      "ret3m": -2.44,
      "ret6m": -3.38,
      "ret1y": -1.07,
      "ret2y": -10.98,
      "ret3y": 3.41
    },
    {
      "code": "539003",
      "name": "建信富时100指数(QDII)A人民币",
      "type": "指数型",
      "nav": 1.4563,
      "ret1w": -0.01,
      "ret1m": 2.78,
      "ret3m": 2.31,
      "ret6m": -1.41,
      "ret1y": 0.47,
      "ret2y": 1.82,
      "ret3y": 29.1
    },
    {
      "code": "539001",
      "name": "建信纳斯达克100指数(QDII)A人民币",
      "type": "指数型",
      "nav": 3.2544,
      "ret1w": 0.34,
      "ret1m": 1.88,
      "ret3m": 6.04,
      "ret6m": -8.12,
      "ret1y": -5.3,
      "ret2y": 3.1,
      "ret3y": 16.12
    },
    {
      "code": "530018",
      "name": "建信深证100指数增强",
      "type": "指数型",
      "nav": 2.0706,
      "ret1w": -0.05,
      "ret1m": -4.59,
      "ret3m": -6.23,
      "ret6m": -19.6,
      "ret1y": -32.98,
      "ret2y": -23.01,
      "ret3y": -2.09
    },
    {
      "code": "970195",
      "name": "兴证资管金麒麟3个月(FOF)C",
      "type": "XZZGJQL3GYFOFC",
      "nav": 0.9408,
      "ret1w": 0.75,
      "ret1m": -0.78,
      "ret3m": 3.21,
      "ret6m": -19.32,
      "ret1y": -31.55,
      "ret2y": -16.4,
      "ret3y": 6.16
    },
    {
      "code": "970194",
      "name": "兴证资管金麒麟3个月(FOF)A",
      "type": "XZZGJQL3GYFOFA",
      "nav": 0.9445,
      "ret1w": 0.75,
      "ret1m": -0.78,
      "ret3m": 3.24,
      "ret6m": -19.16,
      "ret1y": -31.31,
      "ret2y": -16.19,
      "ret3y": 5.87
    },
    {
      "code": "952313",
      "name": "国泰海通君得益三个月持有混合(FOF)C",
      "type": "GTHTJDYSGYCYHHFOFC",
      "nav": 1.1929,
      "ret1w": -0.71,
      "ret1m": -1.23,
      "ret3m": 3.23,
      "ret6m": -13.78,
      "ret1y": -27.24,
      "ret2y": -14.38,
      "ret3y": 4.58
    },
    {
      "code": "952013",
      "name": "国泰海通君得益三个月持有混合(FOF)A",
      "type": "GTHTJDYSGYCYHHFOFA",
      "nav": 1.2217,
      "ret1w": -0.71,
      "ret1m": -1.22,
      "ret3m": 3.25,
      "ret6m": -13.7,
      "ret1y": -27.1,
      "ret2y": -14.04,
      "ret3y": 5.41
    },
    {
      "code": "890008",
      "name": "长江智选3个月持有混合(FOF)A",
      "type": "CJZX3GYCYHHFOFA",
      "nav": 1.5942,
      "ret1w": -4.17,
      "ret1m": -6.98,
      "ret3m": 5.77,
      "ret6m": -19.92,
      "ret1y": -40.21,
      "ret2y": -17.54,
      "ret3y": 10.86
    },
    {
      "code": "881011",
      "name": "招商资管睿丰三个月持有期债券C",
      "type": "ZSZGRFSGYCYQZQC",
      "nav": 1.1483,
      "ret1w": -0.07,
      "ret1m": -0.26,
      "ret3m": -0.09,
      "ret6m": -1.14,
      "ret1y": -1.62,
      "ret2y": -0.33,
      "ret3y": 2.89
    },
    {
      "code": "881010",
      "name": "招商资管睿丰三个月持有期债券A",
      "type": "ZSZGRFSGYCYQZQA",
      "nav": 1.169,
      "ret1w": -0.08,
      "ret1m": -0.26,
      "ret3m": -0.07,
      "ret6m": -1.07,
      "ret1y": -1.47,
      "ret2y": -0.03,
      "ret3y": 3.52
    },
    {
      "code": "880002",
      "name": "招商资管招朝鑫中短债债券A",
      "type": "ZSZGZCXZDZZQA",
      "nav": 1.0895,
      "ret1w": 0.04,
      "ret1m": 0.06,
      "ret3m": 0.24,
      "ret6m": 0.3,
      "ret1y": 0.77,
      "ret2y": 1.76,
      "ret3y": 2.93
    },
    {
      "code": "750003",
      "name": "安信目标收益债券C",
      "type": "AXMBSYZQC",
      "nav": 1.4111,
      "ret1w": -0.01,
      "ret1m": 0.09,
      "ret3m": 0.26,
      "ret6m": 0.09,
      "ret1y": 0.21,
      "ret2y": 0.5,
      "ret3y": 2.64
    },
    {
      "code": "750002",
      "name": "安信目标收益债券A",
      "type": "AXMBSYZQA",
      "nav": 1.4652,
      "ret1w": -0.01,
      "ret1m": 0.1,
      "ret3m": 0.29,
      "ret6m": 0.19,
      "ret1y": 0.41,
      "ret2y": 0.9,
      "ret3y": 3.47
    },
    {
      "code": "720003",
      "name": "财通收益增强债券A",
      "type": "CTSYZQZQA",
      "nav": 1.718,
      "ret1w": -0.44,
      "ret1m": -5.23,
      "ret3m": -6.38,
      "ret6m": -16.97,
      "ret1y": -22.66,
      "ret2y": -3.71,
      "ret3y": 18.93
    },
    {
      "code": "720002",
      "name": "财通可转债债券A",
      "type": "CTKZZZQA",
      "nav": 0.8994,
      "ret1w": -0.56,
      "ret1m": -6.56,
      "ret3m": -7.15,
      "ret6m": -23.59,
      "ret1y": -28.47,
      "ret2y": -21.85,
      "ret3y": -7.31
    }
  ],
  "fundHistories": {
    "671030": [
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
      },
      {
        "date": "2026-12-14",
        "nav": 3.9328
      },
      {
        "date": "2026-12-15",
        "nav": 4.0143
      },
      {
        "date": "2026-12-16",
        "nav": 4.0795
      },
      {
        "date": "2026-12-17",
        "nav": 4.0968
      },
      {
        "date": "2026-12-18",
        "nav": 3.994
      },
      {
        "date": "2026-12-21",
        "nav": 4.1256
      },
      {
        "date": "2026-12-22",
        "nav": 4.0599
      },
      {
        "date": "2026-12-23",
        "nav": 3.9676
      },
      {
        "date": "2026-12-24",
        "nav": 4.1401
      },
      {
        "date": "2026-12-25",
        "nav": 3.9928
      },
      {
        "date": "2026-12-28",
        "nav": 3.902
      }
    ],
    "580008": [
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
      },
      {
        "date": "2026-12-14",
        "nav": 2.6591
      },
      {
        "date": "2026-12-15",
        "nav": 2.6837
      },
      {
        "date": "2026-12-16",
        "nav": 2.7236
      },
      {
        "date": "2026-12-17",
        "nav": 2.7513
      },
      {
        "date": "2026-12-18",
        "nav": 2.735
      },
      {
        "date": "2026-12-21",
        "nav": 2.7099
      },
      {
        "date": "2026-12-22",
        "nav": 2.5797
      },
      {
        "date": "2026-12-23",
        "nav": 2.5073
      },
      {
        "date": "2026-12-24",
        "nav": 2.1146
      },
      {
        "date": "2026-12-25",
        "nav": 2.0576
      },
      {
        "date": "2026-12-28",
        "nav": 2.0305
      }
    ],
    "540010": [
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
      },
      {
        "date": "2026-12-14",
        "nav": 3.3253
      },
      {
        "date": "2026-12-15",
        "nav": 3.3973
      },
      {
        "date": "2026-12-16",
        "nav": 3.5287
      },
      {
        "date": "2026-12-17",
        "nav": 3.582
      },
      {
        "date": "2026-12-18",
        "nav": 3.5038
      },
      {
        "date": "2026-12-21",
        "nav": 3.4639
      },
      {
        "date": "2026-12-22",
        "nav": 3.1778
      },
      {
        "date": "2026-12-23",
        "nav": 3.0279
      },
      {
        "date": "2026-12-24",
        "nav": 3.0397
      },
      {
        "date": "2026-12-25",
        "nav": 2.8402
      },
      {
        "date": "2026-12-28",
        "nav": 2.9005
      }
    ],
    "540009": [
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
      },
      {
        "date": "2026-12-14",
        "nav": 0.8192
      },
      {
        "date": "2026-12-15",
        "nav": 0.8175
      },
      {
        "date": "2026-12-16",
        "nav": 0.805
      },
      {
        "date": "2026-12-17",
        "nav": 0.8
      },
      {
        "date": "2026-12-18",
        "nav": 0.8048
      },
      {
        "date": "2026-12-21",
        "nav": 0.8014
      },
      {
        "date": "2026-12-22",
        "nav": 0.8082
      },
      {
        "date": "2026-12-23",
        "nav": 0.8052
      },
      {
        "date": "2026-12-24",
        "nav": 0.7996
      },
      {
        "date": "2026-12-25",
        "nav": 0.8026
      },
      {
        "date": "2026-12-28",
        "nav": 0.7958
      }
    ],
    "540008": [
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
      },
      {
        "date": "2026-12-14",
        "nav": 1.8219
      },
      {
        "date": "2026-12-15",
        "nav": 1.8182
      },
      {
        "date": "2026-12-16",
        "nav": 1.8406
      },
      {
        "date": "2026-12-17",
        "nav": 1.8039
      },
      {
        "date": "2026-12-18",
        "nav": 1.772
      },
      {
        "date": "2026-12-21",
        "nav": 1.8321
      },
      {
        "date": "2026-12-22",
        "nav": 1.8111
      },
      {
        "date": "2026-12-23",
        "nav": 1.7739
      },
      {
        "date": "2026-12-24",
        "nav": 1.7626
      },
      {
        "date": "2026-12-25",
        "nav": 1.7399
      },
      {
        "date": "2026-12-28",
        "nav": 1.7547
      }
    ],
    "540007": [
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
      },
      {
        "date": "2026-12-14",
        "nav": 2.5315
      },
      {
        "date": "2026-12-15",
        "nav": 2.5276
      },
      {
        "date": "2026-12-16",
        "nav": 2.4959
      },
      {
        "date": "2026-12-17",
        "nav": 2.4804
      },
      {
        "date": "2026-12-18",
        "nav": 2.4689
      },
      {
        "date": "2026-12-21",
        "nav": 2.4961
      },
      {
        "date": "2026-12-22",
        "nav": 2.4782
      },
      {
        "date": "2026-12-23",
        "nav": 2.4278
      },
      {
        "date": "2026-12-24",
        "nav": 2.4211
      },
      {
        "date": "2026-12-25",
        "nav": 2.3869
      },
      {
        "date": "2026-12-28",
        "nav": 2.391
      }
    ],
    "540006": [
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
      },
      {
        "date": "2026-12-14",
        "nav": 5.2838
      },
      {
        "date": "2026-12-15",
        "nav": 5.2932
      },
      {
        "date": "2026-12-16",
        "nav": 5.2921
      },
      {
        "date": "2026-12-17",
        "nav": 5.2691
      },
      {
        "date": "2026-12-18",
        "nav": 5.2558
      },
      {
        "date": "2026-12-21",
        "nav": 5.2791
      },
      {
        "date": "2026-12-22",
        "nav": 5.2677
      },
      {
        "date": "2026-12-23",
        "nav": 5.2677
      },
      {
        "date": "2026-12-24",
        "nav": 5.277
      },
      {
        "date": "2026-12-25",
        "nav": 5.2709
      },
      {
        "date": "2026-12-28",
        "nav": 5.2765
      }
    ],
    "519975": [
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
      },
      {
        "date": "2026-12-14",
        "nav": 1.646
      },
      {
        "date": "2026-12-15",
        "nav": 1.66
      },
      {
        "date": "2026-12-16",
        "nav": 1.66
      },
      {
        "date": "2026-12-17",
        "nav": 1.666
      },
      {
        "date": "2026-12-18",
        "nav": 1.655
      },
      {
        "date": "2026-12-21",
        "nav": 1.679
      },
      {
        "date": "2026-12-22",
        "nav": 1.667
      },
      {
        "date": "2026-12-23",
        "nav": 1.642
      },
      {
        "date": "2026-12-24",
        "nav": 1.663
      },
      {
        "date": "2026-12-25",
        "nav": 1.633
      },
      {
        "date": "2026-12-28",
        "nav": 1.637
      }
    ],
    "519965": [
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
      },
      {
        "date": "2026-12-14",
        "nav": 1.1096
      },
      {
        "date": "2026-12-15",
        "nav": 1.1143
      },
      {
        "date": "2026-12-16",
        "nav": 1.1155
      },
      {
        "date": "2026-12-17",
        "nav": 1.1182
      },
      {
        "date": "2026-12-18",
        "nav": 1.1113
      },
      {
        "date": "2026-12-21",
        "nav": 1.1191
      },
      {
        "date": "2026-12-22",
        "nav": 1.1003
      },
      {
        "date": "2026-12-23",
        "nav": 1.0816
      },
      {
        "date": "2026-12-24",
        "nav": 1.0863
      },
      {
        "date": "2026-12-25",
        "nav": 1.0695
      },
      {
        "date": "2026-12-28",
        "nav": 1.0734
      }
    ],
    "519935": [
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
      },
      {
        "date": "2026-12-14",
        "nav": 2.449
      },
      {
        "date": "2026-12-15",
        "nav": 2.485
      },
      {
        "date": "2026-12-16",
        "nav": 2.496
      },
      {
        "date": "2026-12-17",
        "nav": 2.51
      },
      {
        "date": "2026-12-18",
        "nav": 2.499
      },
      {
        "date": "2026-12-21",
        "nav": 2.512
      },
      {
        "date": "2026-12-22",
        "nav": 2.459
      },
      {
        "date": "2026-12-23",
        "nav": 2.421
      },
      {
        "date": "2026-12-24",
        "nav": 2.451
      },
      {
        "date": "2026-12-25",
        "nav": 2.408
      },
      {
        "date": "2026-12-28",
        "nav": 2.414
      }
    ],
    "519714": [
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
      },
      {
        "date": "2026-12-14",
        "nav": 1.242
      },
      {
        "date": "2026-12-15",
        "nav": 1.233
      },
      {
        "date": "2026-12-16",
        "nav": 1.218
      },
      {
        "date": "2026-12-17",
        "nav": 1.21
      },
      {
        "date": "2026-12-18",
        "nav": 1.218
      },
      {
        "date": "2026-12-21",
        "nav": 1.224
      },
      {
        "date": "2026-12-22",
        "nav": 1.236
      },
      {
        "date": "2026-12-23",
        "nav": 1.232
      },
      {
        "date": "2026-12-24",
        "nav": 1.223
      },
      {
        "date": "2026-12-25",
        "nav": 1.221
      },
      {
        "date": "2026-12-28",
        "nav": 1.214
      }
    ],
    "519673": [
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
      },
      {
        "date": "2026-12-14",
        "nav": 2.136
      },
      {
        "date": "2026-12-15",
        "nav": 2.117
      },
      {
        "date": "2026-12-16",
        "nav": 2.106
      },
      {
        "date": "2026-12-17",
        "nav": 2.13
      },
      {
        "date": "2026-12-18",
        "nav": 2.118
      },
      {
        "date": "2026-12-21",
        "nav": 2.197
      },
      {
        "date": "2026-12-22",
        "nav": 2.172
      },
      {
        "date": "2026-12-23",
        "nav": 2.13
      },
      {
        "date": "2026-12-24",
        "nav": 2.152
      },
      {
        "date": "2026-12-25",
        "nav": 2.098
      },
      {
        "date": "2026-12-28",
        "nav": 2.071
      }
    ],
    "519606": [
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
      },
      {
        "date": "2026-12-14",
        "nav": 1.3135
      },
      {
        "date": "2026-12-15",
        "nav": 1.3619
      },
      {
        "date": "2026-12-16",
        "nav": 1.3623
      },
      {
        "date": "2026-12-17",
        "nav": 1.3395
      },
      {
        "date": "2026-12-18",
        "nav": 1.3403
      },
      {
        "date": "2026-12-21",
        "nav": 1.3235
      },
      {
        "date": "2026-12-22",
        "nav": 1.2489
      },
      {
        "date": "2026-12-23",
        "nav": 1.2187
      },
      {
        "date": "2026-12-24",
        "nav": 1.2246
      },
      {
        "date": "2026-12-25",
        "nav": 1.1844
      },
      {
        "date": "2026-12-28",
        "nav": 1.1873
      }
    ],
    "519193": [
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
      },
      {
        "date": "2026-12-14",
        "nav": 1.9681
      },
      {
        "date": "2026-12-15",
        "nav": 1.9492
      },
      {
        "date": "2026-12-16",
        "nav": 1.9313
      },
      {
        "date": "2026-12-17",
        "nav": 1.9183
      },
      {
        "date": "2026-12-18",
        "nav": 1.9269
      },
      {
        "date": "2026-12-21",
        "nav": 1.9225
      },
      {
        "date": "2026-12-22",
        "nav": 1.9392
      },
      {
        "date": "2026-12-23",
        "nav": 1.9322
      },
      {
        "date": "2026-12-24",
        "nav": 1.9213
      },
      {
        "date": "2026-12-25",
        "nav": 1.9213
      },
      {
        "date": "2026-12-28",
        "nav": 1.9127
      }
    ],
    "501219": [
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
      },
      {
        "date": "2026-12-14",
        "nav": 1.4148
      },
      {
        "date": "2026-12-15",
        "nav": 1.4203
      },
      {
        "date": "2026-12-16",
        "nav": 1.418
      },
      {
        "date": "2026-12-17",
        "nav": 1.4226
      },
      {
        "date": "2026-12-18",
        "nav": 1.4113
      },
      {
        "date": "2026-12-21",
        "nav": 1.4287
      },
      {
        "date": "2026-12-22",
        "nav": 1.4045
      },
      {
        "date": "2026-12-23",
        "nav": 1.3813
      },
      {
        "date": "2026-12-24",
        "nav": 1.3853
      },
      {
        "date": "2026-12-25",
        "nav": 1.3634
      },
      {
        "date": "2026-12-28",
        "nav": 1.3657
      }
    ],
    "501201": [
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
      },
      {
        "date": "2026-12-14",
        "nav": 1.391
      },
      {
        "date": "2026-12-15",
        "nav": 1.4249
      },
      {
        "date": "2026-12-16",
        "nav": 1.4359
      },
      {
        "date": "2026-12-17",
        "nav": 1.4434
      },
      {
        "date": "2026-12-18",
        "nav": 1.4153
      },
      {
        "date": "2026-12-21",
        "nav": 1.4174
      },
      {
        "date": "2026-12-22",
        "nav": 1.3512
      },
      {
        "date": "2026-12-23",
        "nav": 1.2978
      },
      {
        "date": "2026-12-24",
        "nav": 1.3199
      },
      {
        "date": "2026-12-25",
        "nav": 1.256
      },
      {
        "date": "2026-12-28",
        "nav": 1.2577
      }
    ],
    "450009": [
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
      },
      {
        "date": "2026-12-14",
        "nav": 2.6487
      },
      {
        "date": "2026-12-15",
        "nav": 2.6468
      },
      {
        "date": "2026-12-16",
        "nav": 2.6452
      },
      {
        "date": "2026-12-17",
        "nav": 2.6416
      },
      {
        "date": "2026-12-18",
        "nav": 2.6369
      },
      {
        "date": "2026-12-21",
        "nav": 2.6377
      },
      {
        "date": "2026-12-22",
        "nav": 2.6579
      },
      {
        "date": "2026-12-23",
        "nav": 2.6577
      },
      {
        "date": "2026-12-24",
        "nav": 2.6545
      },
      {
        "date": "2026-12-25",
        "nav": 2.6502
      },
      {
        "date": "2026-12-28",
        "nav": 2.649
      }
    ],
    "399011": [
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
      },
      {
        "date": "2026-12-14",
        "nav": 0.9
      },
      {
        "date": "2026-12-15",
        "nav": 0.891
      },
      {
        "date": "2026-12-16",
        "nav": 0.902
      },
      {
        "date": "2026-12-17",
        "nav": 0.896
      },
      {
        "date": "2026-12-18",
        "nav": 0.904
      },
      {
        "date": "2026-12-21",
        "nav": 0.918
      },
      {
        "date": "2026-12-22",
        "nav": 0.904
      },
      {
        "date": "2026-12-23",
        "nav": 0.894
      },
      {
        "date": "2026-12-24",
        "nav": 0.9
      },
      {
        "date": "2026-12-25",
        "nav": 0.883
      },
      {
        "date": "2026-12-28",
        "nav": 0.87
      }
    ],
    "376510": [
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
      },
      {
        "date": "2026-12-14",
        "nav": 2.5325
      },
      {
        "date": "2026-12-15",
        "nav": 2.528
      },
      {
        "date": "2026-12-16",
        "nav": 2.5029
      },
      {
        "date": "2026-12-17",
        "nav": 2.488
      },
      {
        "date": "2026-12-18",
        "nav": 2.5012
      },
      {
        "date": "2026-12-21",
        "nav": 2.4858
      },
      {
        "date": "2026-12-22",
        "nav": 2.5146
      },
      {
        "date": "2026-12-23",
        "nav": 2.528
      },
      {
        "date": "2026-12-24",
        "nav": 2.5136
      },
      {
        "date": "2026-12-25",
        "nav": 2.5362
      },
      {
        "date": "2026-12-28",
        "nav": 2.5362
      }
    ],
    "360001": [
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
      },
      {
        "date": "2026-12-14",
        "nav": 1.1856
      },
      {
        "date": "2026-12-15",
        "nav": 1.1877
      },
      {
        "date": "2026-12-16",
        "nav": 1.1891
      },
      {
        "date": "2026-12-17",
        "nav": 1.1898
      },
      {
        "date": "2026-12-18",
        "nav": 1.1841
      },
      {
        "date": "2026-12-21",
        "nav": 1.1894
      },
      {
        "date": "2026-12-22",
        "nav": 1.1772
      },
      {
        "date": "2026-12-23",
        "nav": 1.1614
      },
      {
        "date": "2026-12-24",
        "nav": 1.167
      },
      {
        "date": "2026-12-25",
        "nav": 1.1491
      },
      {
        "date": "2026-12-28",
        "nav": 1.1469
      }
    ],
    "970185": [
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
      },
      {
        "date": "2026-12-14",
        "nav": 0.9668
      },
      {
        "date": "2026-12-15",
        "nav": 0.9783
      },
      {
        "date": "2026-12-16",
        "nav": 0.981
      },
      {
        "date": "2026-12-17",
        "nav": 0.9825
      },
      {
        "date": "2026-12-18",
        "nav": 0.9762
      },
      {
        "date": "2026-12-21",
        "nav": 0.9765
      },
      {
        "date": "2026-12-22",
        "nav": 0.9518
      },
      {
        "date": "2026-12-23",
        "nav": 0.9308
      },
      {
        "date": "2026-12-24",
        "nav": 0.9396
      },
      {
        "date": "2026-12-25",
        "nav": 0.9184
      },
      {
        "date": "2026-12-28",
        "nav": 0.915
      }
    ],
    "970184": [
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
      },
      {
        "date": "2026-12-14",
        "nav": 1.0296
      },
      {
        "date": "2026-12-15",
        "nav": 1.0419
      },
      {
        "date": "2026-12-16",
        "nav": 1.0448
      },
      {
        "date": "2026-12-17",
        "nav": 1.0463
      },
      {
        "date": "2026-12-18",
        "nav": 1.0397
      },
      {
        "date": "2026-12-21",
        "nav": 1.04
      },
      {
        "date": "2026-12-22",
        "nav": 1.0138
      },
      {
        "date": "2026-12-23",
        "nav": 0.9914
      },
      {
        "date": "2026-12-24",
        "nav": 1.0007
      },
      {
        "date": "2026-12-25",
        "nav": 0.9782
      },
      {
        "date": "2026-12-28",
        "nav": 0.9746
      }
    ],
    "970121": [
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
      },
      {
        "date": "2026-12-14",
        "nav": 1.0297
      },
      {
        "date": "2026-12-15",
        "nav": 1.0289
      },
      {
        "date": "2026-12-16",
        "nav": 1.0257
      },
      {
        "date": "2026-12-17",
        "nav": 1.0252
      },
      {
        "date": "2026-12-18",
        "nav": 1.027
      },
      {
        "date": "2026-12-21",
        "nav": 1.0267
      },
      {
        "date": "2026-12-22",
        "nav": 1.0286
      },
      {
        "date": "2026-12-23",
        "nav": 1.028
      },
      {
        "date": "2026-12-24",
        "nav": 1.0249
      },
      {
        "date": "2026-12-25",
        "nav": 1.025
      },
      {
        "date": "2026-12-28",
        "nav": 1.0242
      }
    ],
    "970119": [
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
      },
      {
        "date": "2026-12-14",
        "nav": 1.006
      },
      {
        "date": "2026-12-15",
        "nav": 1.0051
      },
      {
        "date": "2026-12-16",
        "nav": 1.0021
      },
      {
        "date": "2026-12-17",
        "nav": 1.0016
      },
      {
        "date": "2026-12-18",
        "nav": 1.0034
      },
      {
        "date": "2026-12-21",
        "nav": 1.0031
      },
      {
        "date": "2026-12-22",
        "nav": 1.005
      },
      {
        "date": "2026-12-23",
        "nav": 1.0044
      },
      {
        "date": "2026-12-24",
        "nav": 1.0014
      },
      {
        "date": "2026-12-25",
        "nav": 1.0015
      },
      {
        "date": "2026-12-28",
        "nav": 1.0008
      }
    ],
    "970069": [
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
      },
      {
        "date": "2026-12-14",
        "nav": 0.7212
      },
      {
        "date": "2026-12-15",
        "nav": 0.7218
      },
      {
        "date": "2026-12-16",
        "nav": 0.7113
      },
      {
        "date": "2026-12-17",
        "nav": 0.7058
      },
      {
        "date": "2026-12-18",
        "nav": 0.7104
      },
      {
        "date": "2026-12-21",
        "nav": 0.7053
      },
      {
        "date": "2026-12-22",
        "nav": 0.7108
      },
      {
        "date": "2026-12-23",
        "nav": 0.7112
      },
      {
        "date": "2026-12-24",
        "nav": 0.7077
      },
      {
        "date": "2026-12-25",
        "nav": 0.7138
      },
      {
        "date": "2026-12-28",
        "nav": 0.7109
      }
    ],
    "970067": [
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
      },
      {
        "date": "2026-12-14",
        "nav": 0.7405
      },
      {
        "date": "2026-12-15",
        "nav": 0.7412
      },
      {
        "date": "2026-12-16",
        "nav": 0.7303
      },
      {
        "date": "2026-12-17",
        "nav": 0.7247
      },
      {
        "date": "2026-12-18",
        "nav": 0.7294
      },
      {
        "date": "2026-12-21",
        "nav": 0.7243
      },
      {
        "date": "2026-12-22",
        "nav": 0.7299
      },
      {
        "date": "2026-12-23",
        "nav": 0.7304
      },
      {
        "date": "2026-12-24",
        "nav": 0.7267
      },
      {
        "date": "2026-12-25",
        "nav": 0.733
      },
      {
        "date": "2026-12-28",
        "nav": 0.7301
      }
    ],
    "959991": [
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
      },
      {
        "date": "2026-12-14",
        "nav": 1.9417
      },
      {
        "date": "2026-12-15",
        "nav": 1.9574
      },
      {
        "date": "2026-12-16",
        "nav": 1.9835
      },
      {
        "date": "2026-12-17",
        "nav": 2.0021
      },
      {
        "date": "2026-12-18",
        "nav": 1.9777
      },
      {
        "date": "2026-12-21",
        "nav": 1.9713
      },
      {
        "date": "2026-12-22",
        "nav": 1.8962
      },
      {
        "date": "2026-12-23",
        "nav": 1.8486
      },
      {
        "date": "2026-12-24",
        "nav": 1.8614
      },
      {
        "date": "2026-12-25",
        "nav": 1.8139
      },
      {
        "date": "2026-12-28",
        "nav": 1.8168
      }
    ],
    "952099": [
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
      },
      {
        "date": "2026-12-14",
        "nav": 2.2602
      },
      {
        "date": "2026-12-15",
        "nav": 2.2595
      },
      {
        "date": "2026-12-16",
        "nav": 2.2678
      },
      {
        "date": "2026-12-17",
        "nav": 2.2658
      },
      {
        "date": "2026-12-18",
        "nav": 2.2625
      },
      {
        "date": "2026-12-21",
        "nav": 2.2888
      },
      {
        "date": "2026-12-22",
        "nav": 2.2671
      },
      {
        "date": "2026-12-23",
        "nav": 2.2407
      },
      {
        "date": "2026-12-24",
        "nav": 2.2465
      },
      {
        "date": "2026-12-25",
        "nav": 2.2147
      },
      {
        "date": "2026-12-28",
        "nav": 2.1931
      }
    ],
    "952035": [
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
      },
      {
        "date": "2026-12-14",
        "nav": 0.687
      },
      {
        "date": "2026-12-15",
        "nav": 0.6893
      },
      {
        "date": "2026-12-16",
        "nav": 0.6917
      },
      {
        "date": "2026-12-17",
        "nav": 0.6956
      },
      {
        "date": "2026-12-18",
        "nav": 0.6923
      },
      {
        "date": "2026-12-21",
        "nav": 0.7026
      },
      {
        "date": "2026-12-22",
        "nav": 0.6976
      },
      {
        "date": "2026-12-23",
        "nav": 0.6896
      },
      {
        "date": "2026-12-24",
        "nav": 0.6932
      },
      {
        "date": "2026-12-25",
        "nav": 0.6854
      },
      {
        "date": "2026-12-28",
        "nav": 0.6797
      }
    ],
    "952004": [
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
      },
      {
        "date": "2026-12-14",
        "nav": 3.7724
      },
      {
        "date": "2026-12-15",
        "nav": 3.8013
      },
      {
        "date": "2026-12-16",
        "nav": 3.8432
      },
      {
        "date": "2026-12-17",
        "nav": 3.865
      },
      {
        "date": "2026-12-18",
        "nav": 3.8428
      },
      {
        "date": "2026-12-21",
        "nav": 3.9007
      },
      {
        "date": "2026-12-22",
        "nav": 3.8547
      },
      {
        "date": "2026-12-23",
        "nav": 3.7972
      },
      {
        "date": "2026-12-24",
        "nav": 3.827
      },
      {
        "date": "2026-12-25",
        "nav": 3.7523
      },
      {
        "date": "2026-12-28",
        "nav": 3.7164
      }
    ],
    "881007": [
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
      },
      {
        "date": "2026-12-14",
        "nav": 0.4418
      },
      {
        "date": "2026-12-15",
        "nav": 0.4456
      },
      {
        "date": "2026-12-16",
        "nav": 0.4433
      },
      {
        "date": "2026-12-17",
        "nav": 0.4412
      },
      {
        "date": "2026-12-18",
        "nav": 0.4411
      },
      {
        "date": "2026-12-21",
        "nav": 0.4379
      },
      {
        "date": "2026-12-22",
        "nav": 0.4336
      },
      {
        "date": "2026-12-23",
        "nav": 0.4299
      },
      {
        "date": "2026-12-24",
        "nav": 0.4313
      },
      {
        "date": "2026-12-25",
        "nav": 0.426
      },
      {
        "date": "2026-12-28",
        "nav": 0.4247
      }
    ],
    "880007": [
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
      },
      {
        "date": "2026-12-14",
        "nav": 0.4507
      },
      {
        "date": "2026-12-15",
        "nav": 0.4546
      },
      {
        "date": "2026-12-16",
        "nav": 0.4523
      },
      {
        "date": "2026-12-17",
        "nav": 0.4502
      },
      {
        "date": "2026-12-18",
        "nav": 0.4501
      },
      {
        "date": "2026-12-21",
        "nav": 0.4468
      },
      {
        "date": "2026-12-22",
        "nav": 0.4424
      },
      {
        "date": "2026-12-23",
        "nav": 0.4387
      },
      {
        "date": "2026-12-24",
        "nav": 0.4401
      },
      {
        "date": "2026-12-25",
        "nav": 0.4347
      },
      {
        "date": "2026-12-28",
        "nav": 0.4334
      }
    ],
    "770001": [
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
      },
      {
        "date": "2026-12-14",
        "nav": 1.2596
      },
      {
        "date": "2026-12-15",
        "nav": 1.2626
      },
      {
        "date": "2026-12-16",
        "nav": 1.2611
      },
      {
        "date": "2026-12-17",
        "nav": 1.2616
      },
      {
        "date": "2026-12-18",
        "nav": 1.2597
      },
      {
        "date": "2026-12-21",
        "nav": 1.2583
      },
      {
        "date": "2026-12-22",
        "nav": 1.2559
      },
      {
        "date": "2026-12-23",
        "nav": 1.254
      },
      {
        "date": "2026-12-24",
        "nav": 1.2535
      },
      {
        "date": "2026-12-25",
        "nav": 1.2519
      },
      {
        "date": "2026-12-28",
        "nav": 1.2539
      }
    ],
    "762001": [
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
      },
      {
        "date": "2026-12-14",
        "nav": 1.0876
      },
      {
        "date": "2026-12-15",
        "nav": 1.0871
      },
      {
        "date": "2026-12-16",
        "nav": 1.0774
      },
      {
        "date": "2026-12-17",
        "nav": 1.07
      },
      {
        "date": "2026-12-18",
        "nav": 1.0728
      },
      {
        "date": "2026-12-21",
        "nav": 1.0716
      },
      {
        "date": "2026-12-22",
        "nav": 1.0739
      },
      {
        "date": "2026-12-23",
        "nav": 1.0738
      },
      {
        "date": "2026-12-24",
        "nav": 1.069
      },
      {
        "date": "2026-12-25",
        "nav": 1.0717
      },
      {
        "date": "2026-12-28",
        "nav": 1.0687
      }
    ],
    "750005": [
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
      },
      {
        "date": "2026-12-14",
        "nav": 1.1714
      },
      {
        "date": "2026-12-15",
        "nav": 1.1686
      },
      {
        "date": "2026-12-16",
        "nav": 1.17
      },
      {
        "date": "2026-12-17",
        "nav": 1.1664
      },
      {
        "date": "2026-12-18",
        "nav": 1.1734
      },
      {
        "date": "2026-12-21",
        "nav": 1.1726
      },
      {
        "date": "2026-12-22",
        "nav": 1.1716
      },
      {
        "date": "2026-12-23",
        "nav": 1.1666
      },
      {
        "date": "2026-12-24",
        "nav": 1.1642
      },
      {
        "date": "2026-12-25",
        "nav": 1.1634
      },
      {
        "date": "2026-12-28",
        "nav": 1.1617
      }
    ],
    "750001": [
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
      },
      {
        "date": "2026-12-14",
        "nav": 2.6938
      },
      {
        "date": "2026-12-15",
        "nav": 2.7064
      },
      {
        "date": "2026-12-16",
        "nav": 2.7282
      },
      {
        "date": "2026-12-17",
        "nav": 2.7441
      },
      {
        "date": "2026-12-18",
        "nav": 2.7317
      },
      {
        "date": "2026-12-21",
        "nav": 2.7233
      },
      {
        "date": "2026-12-22",
        "nav": 2.6643
      },
      {
        "date": "2026-12-23",
        "nav": 2.6331
      },
      {
        "date": "2026-12-24",
        "nav": 2.6323
      },
      {
        "date": "2026-12-25",
        "nav": 2.6167
      },
      {
        "date": "2026-12-28",
        "nav": 2.6207
      }
    ],
    "740001": [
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
      },
      {
        "date": "2026-12-14",
        "nav": 2.161
      },
      {
        "date": "2026-12-15",
        "nav": 2.176
      },
      {
        "date": "2026-12-16",
        "nav": 2.208
      },
      {
        "date": "2026-12-17",
        "nav": 2.215
      },
      {
        "date": "2026-12-18",
        "nav": 2.192
      },
      {
        "date": "2026-12-21",
        "nav": 2.185
      },
      {
        "date": "2026-12-22",
        "nav": 2.1
      },
      {
        "date": "2026-12-23",
        "nav": 2.053
      },
      {
        "date": "2026-12-24",
        "nav": 2.071
      },
      {
        "date": "2026-12-25",
        "nav": 2.022
      },
      {
        "date": "2026-12-28",
        "nav": 2.022
      }
    ],
    "730002": [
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
      },
      {
        "date": "2026-12-14",
        "nav": 1.6026
      },
      {
        "date": "2026-12-15",
        "nav": 1.6081
      },
      {
        "date": "2026-12-16",
        "nav": 1.6003
      },
      {
        "date": "2026-12-17",
        "nav": 1.5887
      },
      {
        "date": "2026-12-18",
        "nav": 1.5942
      },
      {
        "date": "2026-12-21",
        "nav": 1.5827
      },
      {
        "date": "2026-12-22",
        "nav": 1.595
      },
      {
        "date": "2026-12-23",
        "nav": 1.6094
      },
      {
        "date": "2026-12-24",
        "nav": 1.6064
      },
      {
        "date": "2026-12-25",
        "nav": 1.6151
      },
      {
        "date": "2026-12-28",
        "nav": 1.6229
      }
    ],
    "730001": [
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
      },
      {
        "date": "2026-12-14",
        "nav": 0.5018
      },
      {
        "date": "2026-12-15",
        "nav": 0.5043
      },
      {
        "date": "2026-12-16",
        "nav": 0.5069
      },
      {
        "date": "2026-12-17",
        "nav": 0.5098
      },
      {
        "date": "2026-12-18",
        "nav": 0.499
      },
      {
        "date": "2026-12-21",
        "nav": 0.5076
      },
      {
        "date": "2026-12-22",
        "nav": 0.4915
      },
      {
        "date": "2026-12-23",
        "nav": 0.4729
      },
      {
        "date": "2026-12-24",
        "nav": 0.4854
      },
      {
        "date": "2026-12-25",
        "nav": 0.4686
      },
      {
        "date": "2026-12-28",
        "nav": 0.4684
      }
    ],
    "720001": [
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
      },
      {
        "date": "2026-12-14",
        "nav": 8.528
      },
      {
        "date": "2026-12-15",
        "nav": 8.644
      },
      {
        "date": "2026-12-16",
        "nav": 8.817
      },
      {
        "date": "2026-12-17",
        "nav": 8.958
      },
      {
        "date": "2026-12-18",
        "nav": 8.76
      },
      {
        "date": "2026-12-21",
        "nav": 8.744
      },
      {
        "date": "2026-12-22",
        "nav": 8.165
      },
      {
        "date": "2026-12-23",
        "nav": 7.854
      },
      {
        "date": "2026-12-24",
        "nav": 7.88
      },
      {
        "date": "2026-12-25",
        "nav": 7.623
      },
      {
        "date": "2026-12-28",
        "nav": 7.759
      }
    ]
  },
  "fundPremium": [
    {
      "code": "671030",
      "name": "西部利得事件驱动股票A",
      "type": "股票型",
      "discount": 0.27,
      "nav": 3.902,
      "price": 3.902,
      "signal": "正常"
    },
    {
      "code": "580008",
      "name": "东吴新产业精选股票A",
      "type": "股票型",
      "discount": 0.53,
      "nav": 2.0305,
      "price": 2.0305,
      "signal": "正常"
    },
    {
      "code": "540010",
      "name": "汇丰晋信科技先锋股票",
      "type": "股票型",
      "discount": 0.81,
      "nav": 2.9005,
      "price": 2.9005,
      "signal": "正常"
    },
    {
      "code": "540009",
      "name": "汇丰晋信消费红利股票",
      "type": "股票型",
      "discount": 0.03,
      "nav": 0.7958,
      "price": 0.7958,
      "signal": "正常"
    },
    {
      "code": "540008",
      "name": "汇丰晋信低碳先锋股票A",
      "type": "股票型",
      "discount": 0.21,
      "nav": 1.7547,
      "price": 1.7547,
      "signal": "正常"
    },
    {
      "code": "540007",
      "name": "汇丰晋信中小盘股票",
      "type": "股票型",
      "discount": 0.21,
      "nav": 2.391,
      "price": 2.391,
      "signal": "正常"
    },
    {
      "code": "540006",
      "name": "汇丰晋信大盘股票A",
      "type": "股票型",
      "discount": 0.0,
      "nav": 5.2765,
      "price": 5.2765,
      "signal": "正常"
    },
    {
      "code": "519975",
      "name": "长信量化中小盘股票A",
      "type": "股票型",
      "discount": 0.12,
      "nav": 1.637,
      "price": 1.637,
      "signal": "正常"
    },
    {
      "code": "519965",
      "name": "长信量化多策略股票A",
      "type": "股票型",
      "discount": 0.2,
      "nav": 1.0734,
      "price": 1.0734,
      "signal": "正常"
    },
    {
      "code": "519935",
      "name": "长信创新驱动股票A",
      "type": "股票型",
      "discount": 0.2,
      "nav": 2.414,
      "price": 2.414,
      "signal": "正常"
    },
    {
      "code": "519714",
      "name": "交银消费新驱动股票A",
      "type": "股票型",
      "discount": 0.04,
      "nav": 1.214,
      "price": 1.214,
      "signal": "正常"
    },
    {
      "code": "519673",
      "name": "银河康乐股票A",
      "type": "股票型",
      "discount": 0.29,
      "nav": 2.071,
      "price": 2.071,
      "signal": "正常"
    },
    {
      "code": "519606",
      "name": "国泰金鑫股票A",
      "type": "股票型",
      "discount": 0.51,
      "nav": 1.1873,
      "price": 1.1873,
      "signal": "正常"
    },
    {
      "code": "519193",
      "name": "万家消费成长A",
      "type": "股票型",
      "discount": 0.03,
      "nav": 1.9127,
      "price": 1.9127,
      "signal": "正常"
    },
    {
      "code": "501219",
      "name": "华夏智胜先锋股票(LOF)A",
      "type": "股票型",
      "discount": 0.22,
      "nav": 1.3657,
      "price": 1.3657,
      "signal": "正常"
    },
    {
      "code": "501201",
      "name": "红土创新科技创新股票(LOF)A",
      "type": "股票型",
      "discount": 0.56,
      "nav": 1.2577,
      "price": 1.2577,
      "signal": "正常"
    },
    {
      "code": "450009",
      "name": "国富中小盘股票A",
      "type": "股票型",
      "discount": -0.02,
      "nav": 2.649,
      "price": 2.649,
      "signal": "正常"
    },
    {
      "code": "399011",
      "name": "中海医疗保健主题股票A",
      "type": "股票型",
      "discount": 0.26,
      "nav": 0.87,
      "price": 0.87,
      "signal": "正常"
    },
    {
      "code": "376510",
      "name": "摩根大盘蓝筹股票A",
      "type": "股票型",
      "discount": -0.1,
      "nav": 2.5362,
      "price": 2.5362,
      "signal": "正常"
    },
    {
      "code": "360001",
      "name": "光大量化股票A",
      "type": "股票型",
      "discount": 0.18,
      "nav": 1.1469,
      "price": 1.1469,
      "signal": "正常"
    }
  ],
  "fundRiskMetrics": [
    {
      "code": "671030",
      "name": "西部利得事件驱动股票A",
      "type": "股票型",
      "maxDrawdown": 8.13,
      "sharpe": -2.11,
      "calmar": -2.11
    },
    {
      "code": "580008",
      "name": "东吴新产业精选股票A",
      "type": "股票型",
      "maxDrawdown": 15.88,
      "sharpe": -3.29,
      "calmar": -3.29
    },
    {
      "code": "540010",
      "name": "汇丰晋信科技先锋股票",
      "type": "股票型",
      "maxDrawdown": 24.39,
      "sharpe": -2.68,
      "calmar": -2.68
    },
    {
      "code": "540009",
      "name": "汇丰晋信消费红利股票",
      "type": "股票型",
      "maxDrawdown": 1.05,
      "sharpe": 4.48,
      "calmar": 4.48
    },
    {
      "code": "540008",
      "name": "汇丰晋信低碳先锋股票A",
      "type": "股票型",
      "maxDrawdown": 6.33,
      "sharpe": -2.56,
      "calmar": -2.56
    },
    {
      "code": "540007",
      "name": "汇丰晋信中小盘股票",
      "type": "股票型",
      "maxDrawdown": 6.31,
      "sharpe": -1.6,
      "calmar": -1.6
    },
    {
      "code": "540006",
      "name": "汇丰晋信大盘股票A",
      "type": "股票型",
      "maxDrawdown": 0.08,
      "sharpe": 1.03,
      "calmar": 1.03
    },
    {
      "code": "519975",
      "name": "长信量化中小盘股票A",
      "type": "股票型",
      "maxDrawdown": 3.75,
      "sharpe": -3.2,
      "calmar": -3.2
    },
    {
      "code": "519965",
      "name": "长信量化多策略股票A",
      "type": "股票型",
      "maxDrawdown": 6.12,
      "sharpe": -2.98,
      "calmar": -2.98
    },
    {
      "code": "519935",
      "name": "长信创新驱动股票A",
      "type": "股票型",
      "maxDrawdown": 5.85,
      "sharpe": -4.77,
      "calmar": -4.77
    },
    {
      "code": "519714",
      "name": "交银消费新驱动股票A",
      "type": "股票型",
      "maxDrawdown": 1.23,
      "sharpe": 4.08,
      "calmar": 4.08
    },
    {
      "code": "519673",
      "name": "银河康乐股票A",
      "type": "股票型",
      "maxDrawdown": 8.61,
      "sharpe": -0.42,
      "calmar": -0.42
    },
    {
      "code": "519606",
      "name": "国泰金鑫股票A",
      "type": "股票型",
      "maxDrawdown": 15.43,
      "sharpe": -3.42,
      "calmar": -3.42
    },
    {
      "code": "519193",
      "name": "万家消费成长A",
      "type": "股票型",
      "maxDrawdown": 0.77,
      "sharpe": 0.74,
      "calmar": 0.74
    },
    {
      "code": "501219",
      "name": "华夏智胜先锋股票(LOF)A",
      "type": "股票型",
      "maxDrawdown": 6.62,
      "sharpe": -2.5,
      "calmar": -2.5
    },
    {
      "code": "501201",
      "name": "红土创新科技创新股票(LOF)A",
      "type": "股票型",
      "maxDrawdown": 16.91,
      "sharpe": -3.89,
      "calmar": -3.89
    },
    {
      "code": "450009",
      "name": "国富中小盘股票A",
      "type": "股票型",
      "maxDrawdown": 0.65,
      "sharpe": 2.36,
      "calmar": 2.36
    },
    {
      "code": "399011",
      "name": "中海医疗保健主题股票A",
      "type": "股票型",
      "maxDrawdown": 7.85,
      "sharpe": -0.42,
      "calmar": -0.42
    },
    {
      "code": "376510",
      "name": "摩根大盘蓝筹股票A",
      "type": "股票型",
      "maxDrawdown": 3.04,
      "sharpe": 2.52,
      "calmar": 2.52
    },
    {
      "code": "360001",
      "name": "光大量化股票A",
      "type": "股票型",
      "maxDrawdown": 5.35,
      "sharpe": -1.19,
      "calmar": -1.19
    }
  ],
  "news": [
    {
      "title": "12月28日上午，K9668次动车组列车从内蒙古阿拉善盟巴彦浩特站缓缓驶出，银川至巴彦浩特铁路正式通车运营。作为国家“八纵八横”高铁网京兰通道的重要延伸，以及国内首条时速200公里单线高速铁路，银巴铁路的开通标志着巴彦浩特镇正式结束不通铁路的历史，为宁蒙两个自治区协同发展再添一条交通大动脉。图为12月28日，列车行进在银巴铁路宁夏银川市永宁县境内路段上。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "02:35",
      "impact": "neutral"
    },
    {
      "title": "记者28日从生态环境部例行新闻发布会上获悉，目前31个省级行政区域印发实施本地区适应气候变化行动方案，39个城市开展深化气候适应型城市建设试点。当前，以全球变暖为显著特征的气候变化持续演进，深刻影响着人类生存和经济社会发展。近年来，生态环境部会同有关部门联合印发《国家适应气候变化战略2035》，积极推进适应气候变化工作。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "02:35",
      "impact": "neutral"
    },
    {
      "title": "年终岁尾，重大交通工程建设加快推进。从跨江大桥飞架两岸，到海底隧道加速掘进，再到高速公路加快延伸，一批交通基础设施项目取得新进展。近日召开的2027年全国交通运输工作会议提出，2026年以来，我国交通固定资产投资保持高位，预计全年完成3.4万亿元，交通基础设施建设持续推进。面向2027年，我国将持续推进重大交通工程项目建设，推动交通运输持续向新向优向好发展。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "02:35",
      "impact": "neutral"
    },
    {
      "title": "近日，贵州省黔西南布依族苗族自治州安龙县八坎河团结、者孔400兆瓦光伏项目全容量建成投运。8200亩深蓝色光伏板沿喀斯特山脊铺展，这个州内单体容量最大的山地光伏电站，年发电量可达5亿千瓦时，满足约55万人一年的用电需求。据介绍，喀斯特山区地块分散、山高坡陡，传统施工方式实施难度极大。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "02:34",
      "impact": "neutral"
    },
    {
      "title": "最新版国家医保药品目录将于2027年1月1日落地实施。此次调整纳入了哪些新药？将如何为患者减负？近日，国新办举行吹风会进行解读。“新增107种药品进入医保，其中103种是5年内上市的新通用名药。”国家医保局医药服务管理司司长黄心宇介绍，新增品种覆盖肿瘤、罕见病、慢性病、精神疾病等治疗领域，调整后，新版医保药品目录总数达3331种。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "02:34",
      "impact": "neutral"
    },
    {
      "title": "国家卫生健康委近日发布《生物医学新技术临床转化应用技术评估和伦理评估工作规则（试行）》，将对拟临床转化应用的生物医学新技术开展技术评估和伦理评估，构建基于风险分级递进式的评估机制。生物医学新技术研发及临床转化周期较短，受当前科技水平与认知局限，部分安全隐患、远期风险难以在研究阶段充分显现。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "02:33",
      "impact": "neutral"
    },
    {
      "title": "国家卫生健康委、国家中医药局、国家疾控局日前联合印发《卫生健康宣传教育“十五五”规划》，到2030年，全国居民健康素养水平力争提升到40%。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "02:33",
      "impact": "neutral"
    },
    {
      "title": "国家统计局28日发布关于2025年国内生产总值（GDP）最终核实的公告，经最终核实，2025年，GDP现价总量为1400573亿元，比初步核算数减少1306亿元；按不变价格计算，比上年增长5.0%，与初步核算数相同。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "02:31",
      "impact": "neutral"
    },
    {
      "title": "证券时报记者江聃12月28日，生态环境部表示，环评全链条制度改革试点已于近日正式启动，将在全国部分省（区、市）选取若干生态环境重点管控单元，分批分期开展改革探索，推动生态环境分区管控、环境影响评价、排污许可三项制度全链条协同管理，进一步提升生态环境治理效能。生态环境部新闻发言人、宣教司司长裴晓菲表示，此举将重点在前端管控更精准、项目落地更高效和证后监管更有力等三个方面实现突破。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "02:18",
      "impact": "neutral"
    },
    {
      "title": "时报数说 云南高铁开通运营10周年 累计运送旅客超3.2亿人次",
      "tag": "快讯",
      "source": "东方财富",
      "time": "02:18",
      "impact": "neutral"
    }
  ],
  "sentimentIndex": {
    "score": 48,
    "label": "中性",
    "upDownRatio": "2,705/1,647",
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
