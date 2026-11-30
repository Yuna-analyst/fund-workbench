// 基金分析工作台 - 数据层
// 数据源: 腾讯行情 + 东方财富公开API
// 自动生成于 2026-11-30 23:17:00
// 交易日数据, 仅供参考
window.fundData = {
  "updateTime": "2026-11-30 23:17 · 收市",
  "marketStatus": "closed",
  "dataSource": "腾讯行情 + 东方财富",
  "tradingDate": "2026-11-30",
  "indices": [
    {
      "name": "上证指数",
      "code": "000001",
      "value": 3674.49,
      "change": 68.0,
      "changePct": "+1.89%",
      "high": 3674.49,
      "low": 3592.51,
      "volume": 643970960.0,
      "amount": 1094820260000.0
    },
    {
      "name": "深证成指",
      "code": "399001",
      "value": 11153.74,
      "change": 339.72,
      "changePct": "+3.14%",
      "high": 11178.3,
      "low": 10708.01,
      "volume": 768758791.0,
      "amount": 1228924110000.0
    },
    {
      "name": "创业板指",
      "code": "399006",
      "value": 2542.18,
      "change": 98.22,
      "changePct": "+4.02%",
      "high": 2556.16,
      "low": 2392.07,
      "volume": 251285653.0,
      "amount": 648821980000.0
    },
    {
      "name": "科创50",
      "code": "000688",
      "value": 1422.0,
      "change": 75.75,
      "changePct": "+5.63%",
      "high": 1429.61,
      "low": 1332.43,
      "volume": 16504493.0,
      "amount": 167405510000.0
    },
    {
      "name": "沪深300",
      "code": "000300",
      "value": 4114.32,
      "change": 51.26,
      "changePct": "+1.26%",
      "high": 4119.38,
      "low": 4026.77,
      "volume": 273424267.0,
      "amount": 703119400000.0
    },
    {
      "name": "中证500",
      "code": "000905",
      "value": 6572.73,
      "change": 259.1,
      "changePct": "+4.10%",
      "high": 6577.76,
      "low": 6296.06,
      "volume": 191511084.0,
      "amount": 416167010000.0
    }
  ],
  "marketKPIs": {
    "totalAmount": {
      "val": "4.26万亿",
      "label": "成交额",
      "rawAmount": 4259258270000.0,
      "change": ""
    },
    "upDown": {
      "val": "5,300/164",
      "label": "涨/跌家数",
      "rawUp": 5300,
      "rawDown": 164,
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
    "totalInflow": 35.89,
    "totalOutflow": 0,
    "netFlow": 35.89,
    "netFlowTrend": [
      7.18,
      14.36,
      21.53,
      28.71,
      35.89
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
      "inflow": 13.3,
      "pct": 8.55
    },
    {
      "name": "半导体",
      "inflow": 6.85,
      "pct": 10.05
    },
    {
      "name": "芯片",
      "inflow": 3.79,
      "pct": 10.05
    },
    {
      "name": "5G",
      "inflow": 3.45,
      "pct": 8.22
    },
    {
      "name": "传媒",
      "inflow": 1.77,
      "pct": 2.92
    },
    {
      "name": "创新药",
      "inflow": 1.59,
      "pct": 1.26
    },
    {
      "name": "军工",
      "inflow": 1.58,
      "pct": 3.9
    },
    {
      "name": "有色",
      "inflow": 1.51,
      "pct": 1.22
    },
    {
      "name": "医疗",
      "inflow": 1.25,
      "pct": 0.9
    },
    {
      "name": "人工智能",
      "inflow": 0.8,
      "pct": 6.7
    },
    {
      "name": "光伏",
      "inflow": 0.66,
      "pct": 2.57
    },
    {
      "name": "新能源",
      "inflow": 0.54,
      "pct": 2.24
    },
    {
      "name": "云计算",
      "inflow": 0.51,
      "pct": 6.56
    },
    {
      "name": "新能源车",
      "inflow": 0.42,
      "pct": 2.35
    },
    {
      "name": "地产",
      "inflow": 0.34,
      "pct": 1.84
    },
    {
      "name": "电子",
      "inflow": 0.28,
      "pct": 8.48
    },
    {
      "name": "游戏",
      "inflow": 0.28,
      "pct": 2.61
    },
    {
      "name": "家电",
      "inflow": 0.22,
      "pct": 2.53
    },
    {
      "name": "计算机",
      "inflow": 0.06,
      "pct": 4.56
    },
    {
      "name": "基建",
      "inflow": 0.02,
      "pct": 1.28
    }
  ],
  "sectors": [
    {
      "name": "半导体",
      "code": "512480",
      "price": 0.843,
      "changePct": 10.05,
      "change": 0.077,
      "turnover": 22.84
    },
    {
      "name": "芯片",
      "code": "159995",
      "price": 0.92,
      "changePct": 10.05,
      "change": 0.084,
      "turnover": 12.65
    },
    {
      "name": "通信",
      "code": "515880",
      "price": 0.457,
      "changePct": 8.55,
      "change": 0.036,
      "turnover": 44.33
    },
    {
      "name": "电子",
      "code": "515260",
      "price": 0.678,
      "changePct": 8.48,
      "change": 0.053,
      "turnover": 0.95
    },
    {
      "name": "5G",
      "code": "515050",
      "price": 0.711,
      "changePct": 8.22,
      "change": 0.054,
      "turnover": 11.49
    },
    {
      "name": "人工智能",
      "code": "515980",
      "price": 0.812,
      "changePct": 6.7,
      "change": 0.051,
      "turnover": 2.67
    },
    {
      "name": "云计算",
      "code": "516510",
      "price": 1.429,
      "changePct": 6.56,
      "change": 0.088,
      "turnover": 1.7
    },
    {
      "name": "计算机",
      "code": "512720",
      "price": 1.008,
      "changePct": 4.56,
      "change": 0.044,
      "turnover": 0.21
    },
    {
      "name": "军工",
      "code": "512660",
      "price": 0.986,
      "changePct": 3.9,
      "change": 0.037,
      "turnover": 5.26
    },
    {
      "name": "传媒",
      "code": "512980",
      "price": 0.775,
      "changePct": 2.92,
      "change": 0.022,
      "turnover": 5.89
    },
    {
      "name": "游戏",
      "code": "516010",
      "price": 0.942,
      "changePct": 2.61,
      "change": 0.024,
      "turnover": 0.93
    },
    {
      "name": "光伏",
      "code": "515790",
      "price": 0.678,
      "changePct": 2.57,
      "change": 0.017,
      "turnover": 2.19
    },
    {
      "name": "家电",
      "code": "159996",
      "price": 1.42,
      "changePct": 2.53,
      "change": 0.035,
      "turnover": 0.75
    },
    {
      "name": "新能源车",
      "code": "515030",
      "price": 1.261,
      "changePct": 2.35,
      "change": 0.029,
      "turnover": 1.39
    },
    {
      "name": "新能源",
      "code": "516160",
      "price": 1.917,
      "changePct": 2.24,
      "change": 0.042,
      "turnover": 1.79
    },
    {
      "name": "地产",
      "code": "512200",
      "price": 1.05,
      "changePct": 1.84,
      "change": 0.019,
      "turnover": 1.12
    },
    {
      "name": "基建",
      "code": "516950",
      "price": 0.946,
      "changePct": 1.28,
      "change": 0.012,
      "turnover": 0.06
    },
    {
      "name": "创新药",
      "code": "159992",
      "price": 0.806,
      "changePct": 1.26,
      "change": 0.01,
      "turnover": 5.31
    },
    {
      "name": "有色",
      "code": "512400",
      "price": 1.326,
      "changePct": 1.22,
      "change": 0.016,
      "turnover": 5.05
    },
    {
      "name": "医疗",
      "code": "512170",
      "price": 0.337,
      "changePct": 0.9,
      "change": 0.003,
      "turnover": 4.17
    },
    {
      "name": "钢铁",
      "code": "515210",
      "price": 1.012,
      "changePct": 0.7,
      "change": 0.007,
      "turnover": 0.54
    },
    {
      "name": "食品",
      "code": "515710",
      "price": 0.518,
      "changePct": 0.39,
      "change": 0.002,
      "turnover": 0.2
    },
    {
      "name": "农业",
      "code": "159825",
      "price": 0.704,
      "changePct": 0.28,
      "change": 0.002,
      "turnover": 0.48
    },
    {
      "name": "券商",
      "code": "512000",
      "price": 0.479,
      "changePct": 0.0,
      "change": 0.0,
      "turnover": 11.2
    },
    {
      "name": "白酒",
      "code": "512690",
      "price": 0.436,
      "changePct": -0.23,
      "change": -0.001,
      "turnover": 5.75
    },
    {
      "name": "医药",
      "code": "512010",
      "price": 0.387,
      "changePct": -0.26,
      "change": -0.001,
      "turnover": 3.92
    },
    {
      "name": "煤炭",
      "code": "515220",
      "price": 1.147,
      "changePct": -0.78,
      "change": -0.009,
      "turnover": 3.95
    },
    {
      "name": "银行",
      "code": "512800",
      "price": 0.902,
      "changePct": -1.2,
      "change": -0.011,
      "turnover": 16.94
    }
  ],
  "etfFlow": [
    {
      "name": "科创50ETF",
      "code": "588000",
      "price": 1.499,
      "changePct": 3.59,
      "amount": 188.05,
      "netFlow": 47.01
    },
    {
      "name": "沪深300ETF",
      "code": "510300",
      "price": 4.183,
      "changePct": 0.5,
      "amount": 132.18,
      "netFlow": 33.04
    },
    {
      "name": "中证500ETF",
      "code": "510500",
      "price": 6.595,
      "changePct": 2.98,
      "amount": 62.21,
      "netFlow": 15.55
    },
    {
      "name": "上证50ETF",
      "code": "510050",
      "price": 2.971,
      "changePct": 0.3,
      "amount": 31.36,
      "netFlow": 7.84
    },
    {
      "name": "半导体ETF",
      "code": "512480",
      "price": 0.843,
      "changePct": 10.05,
      "amount": 22.84,
      "netFlow": 5.71
    },
    {
      "name": "沪深300ETF",
      "code": "510310",
      "price": 4.067,
      "changePct": 0.62,
      "amount": 22.58,
      "netFlow": 5.64
    },
    {
      "name": "沪深300ETF",
      "code": "159919",
      "price": 4.37,
      "changePct": 0.62,
      "amount": 17.11,
      "netFlow": 4.28
    },
    {
      "name": "新能源ETF",
      "code": "516160",
      "price": 1.917,
      "changePct": 2.24,
      "amount": 1.79,
      "netFlow": 0.45
    },
    {
      "name": "医药ETF",
      "code": "512010",
      "price": 0.387,
      "changePct": -0.26,
      "amount": 3.92,
      "netFlow": -0.98
    },
    {
      "name": "券商ETF",
      "code": "512000",
      "price": 0.479,
      "changePct": 0.0,
      "amount": 11.2,
      "netFlow": -2.8
    }
  ],
  "nationalTeamETF": [
    {
      "name": "华泰柏瑞沪深300ETF",
      "code": "510300",
      "price": 4.183,
      "changePct": 0.5,
      "amount": 132.18,
      "share": "--",
      "shareChange": "--",
      "status": "正常"
    },
    {
      "name": "华夏上证50ETF",
      "code": "510050",
      "price": 2.971,
      "changePct": 0.3,
      "amount": 31.36,
      "share": "--",
      "shareChange": "--",
      "status": "正常"
    },
    {
      "name": "南方中证500ETF",
      "code": "510500",
      "price": 6.595,
      "changePct": 2.98,
      "amount": 62.21,
      "share": "--",
      "shareChange": "--",
      "status": "正常"
    },
    {
      "name": "嘉实沪深300ETF",
      "code": "159919",
      "price": 4.37,
      "changePct": 0.62,
      "amount": 17.11,
      "share": "--",
      "shareChange": "--",
      "status": "正常"
    },
    {
      "name": "易方达沪深300ETF",
      "code": "510310",
      "price": 4.067,
      "changePct": 0.62,
      "amount": 22.58,
      "share": "--",
      "shareChange": "--",
      "status": "正常"
    }
  ],
  "sectorCrowding": [
    {
      "name": "半导体",
      "turnover": 22.84,
      "percentile": 55,
      "level": "中",
      "status": "适中"
    },
    {
      "name": "芯片",
      "turnover": 12.65,
      "percentile": 55,
      "level": "中",
      "status": "适中"
    },
    {
      "name": "通信",
      "turnover": 44.33,
      "percentile": 80,
      "level": "高",
      "status": "高拥挤"
    },
    {
      "name": "电子",
      "turnover": 0.95,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "5G",
      "turnover": 11.49,
      "percentile": 55,
      "level": "中",
      "status": "适中"
    },
    {
      "name": "人工智能",
      "turnover": 2.67,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "云计算",
      "turnover": 1.7,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "计算机",
      "turnover": 0.21,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "军工",
      "turnover": 5.26,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "传媒",
      "turnover": 5.89,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "游戏",
      "turnover": 0.93,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "光伏",
      "turnover": 2.19,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "家电",
      "turnover": 0.75,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "新能源车",
      "turnover": 1.39,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "新能源",
      "turnover": 1.79,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "地产",
      "turnover": 1.12,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "基建",
      "turnover": 0.06,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "创新药",
      "turnover": 5.31,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "有色",
      "turnover": 5.05,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "医疗",
      "turnover": 4.17,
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
      "nav": 4.0292,
      "ret1w": 8.82,
      "ret1m": 13.31,
      "ret3m": 7.28,
      "ret6m": -13.47,
      "ret1y": -18.77,
      "ret2y": 4.7,
      "ret3y": 77.1
    },
    {
      "code": "580008",
      "name": "东吴新产业精选股票A",
      "type": "股票型",
      "nav": 2.9793,
      "ret1w": 4.16,
      "ret1m": 13.59,
      "ret3m": 4.88,
      "ret6m": -29.84,
      "ret1y": -40.36,
      "ret2y": -22.18,
      "ret3y": 10.0
    },
    {
      "code": "540010",
      "name": "汇丰晋信科技先锋股票",
      "type": "股票型",
      "nav": 3.7633,
      "ret1w": 8.35,
      "ret1m": 26.7,
      "ret3m": 12.52,
      "ret6m": -35.23,
      "ret1y": -35.65,
      "ret2y": 15.51,
      "ret3y": 93.9
    },
    {
      "code": "540009",
      "name": "汇丰晋信消费红利股票",
      "type": "股票型",
      "nav": 0.7615,
      "ret1w": 0.12,
      "ret1m": -1.33,
      "ret3m": 3.93,
      "ret6m": 6.55,
      "ret1y": 8.26,
      "ret2y": -4.88,
      "ret3y": 2.3
    },
    {
      "code": "540008",
      "name": "汇丰晋信低碳先锋股票A",
      "type": "股票型",
      "nav": 1.8464,
      "ret1w": 1.81,
      "ret1m": 1.42,
      "ret3m": -3.13,
      "ret6m": -12.92,
      "ret1y": -27.89,
      "ret2y": -32.9,
      "ret3y": -27.76
    },
    {
      "code": "540007",
      "name": "汇丰晋信中小盘股票",
      "type": "股票型",
      "nav": 2.4522,
      "ret1w": 1.26,
      "ret1m": -0.4,
      "ret3m": -2.99,
      "ret6m": -10.45,
      "ret1y": -22.61,
      "ret2y": -27.97,
      "ret3y": -0.64
    },
    {
      "code": "540006",
      "name": "汇丰晋信大盘股票A",
      "type": "股票型",
      "nav": 5.3586,
      "ret1w": 0.76,
      "ret1m": 2.94,
      "ret3m": 1.83,
      "ret6m": -3.52,
      "ret1y": -1.61,
      "ret2y": 1.83,
      "ret3y": 31.89
    },
    {
      "code": "519975",
      "name": "长信量化中小盘股票A",
      "type": "股票型",
      "nav": 1.647,
      "ret1w": 4.44,
      "ret1m": 6.88,
      "ret3m": 2.81,
      "ret6m": -14.88,
      "ret1y": -18.51,
      "ret2y": -7.73,
      "ret3y": 23.83
    },
    {
      "code": "519965",
      "name": "长信量化多策略股票A",
      "type": "股票型",
      "nav": 1.1462,
      "ret1w": 3.49,
      "ret1m": 7.28,
      "ret3m": 4.69,
      "ret6m": -16.08,
      "ret1y": -18.31,
      "ret2y": -6.58,
      "ret3y": 10.7
    },
    {
      "code": "519935",
      "name": "长信创新驱动股票A",
      "type": "股票型",
      "nav": 2.608,
      "ret1w": 4.32,
      "ret1m": 7.95,
      "ret3m": 3.74,
      "ret6m": -25.63,
      "ret1y": -25.36,
      "ret2y": 21.47,
      "ret3y": 105.19
    },
    {
      "code": "519714",
      "name": "交银消费新驱动股票A",
      "type": "股票型",
      "nav": 1.161,
      "ret1w": 0.43,
      "ret1m": 0.61,
      "ret3m": 3.2,
      "ret6m": 4.13,
      "ret1y": 6.61,
      "ret2y": -7.86,
      "ret3y": -8.29
    },
    {
      "code": "519673",
      "name": "银河康乐股票A",
      "type": "股票型",
      "nav": 2.099,
      "ret1w": 2.29,
      "ret1m": 2.84,
      "ret3m": -5.07,
      "ret6m": -11.21,
      "ret1y": -11.7,
      "ret2y": -17.56,
      "ret3y": -3.58
    },
    {
      "code": "519606",
      "name": "国泰金鑫股票A",
      "type": "股票型",
      "nav": 1.4082,
      "ret1w": 10.18,
      "ret1m": 19.31,
      "ret3m": 30.34,
      "ret6m": -20.74,
      "ret1y": -49.74,
      "ret2y": -49.05,
      "ret3y": -25.76
    },
    {
      "code": "519193",
      "name": "万家消费成长A",
      "type": "股票型",
      "nav": 1.8765,
      "ret1w": 0.38,
      "ret1m": 0.36,
      "ret3m": -0.72,
      "ret6m": -3.66,
      "ret1y": 5.46,
      "ret2y": -1.56,
      "ret3y": -3.38
    },
    {
      "code": "501219",
      "name": "华夏智胜先锋股票(LOF)A",
      "type": "股票型",
      "nav": 1.423,
      "ret1w": 3.91,
      "ret1m": 7.04,
      "ret3m": 3.82,
      "ret6m": -15.69,
      "ret1y": -18.8,
      "ret2y": -7.74,
      "ret3y": 20.89
    },
    {
      "code": "501201",
      "name": "红土创新科技创新股票(LOF)A",
      "type": "股票型",
      "nav": 1.5249,
      "ret1w": 9.16,
      "ret1m": 21.46,
      "ret3m": 4.67,
      "ret6m": -36.59,
      "ret1y": -43.93,
      "ret2y": 14.57,
      "ret3y": 47.56
    },
    {
      "code": "450009",
      "name": "国富中小盘股票A",
      "type": "股票型",
      "nav": 2.5886,
      "ret1w": 1.19,
      "ret1m": 2.54,
      "ret3m": 1.54,
      "ret6m": 1.46,
      "ret1y": -2.13,
      "ret2y": -3.73,
      "ret3y": 3.25
    },
    {
      "code": "399011",
      "name": "中海医疗保健主题股票A",
      "type": "股票型",
      "nav": 0.929,
      "ret1w": 2.2,
      "ret1m": 6.29,
      "ret3m": 4.38,
      "ret6m": -9.28,
      "ret1y": -1.48,
      "ret2y": -12.85,
      "ret3y": -15.93
    },
    {
      "code": "376510",
      "name": "摩根大盘蓝筹股票A",
      "type": "股票型",
      "nav": 2.4086,
      "ret1w": -0.22,
      "ret1m": -0.49,
      "ret3m": 0.77,
      "ret6m": 2.26,
      "ret1y": 3.37,
      "ret2y": 2.78,
      "ret3y": 11.18
    },
    {
      "code": "360001",
      "name": "光大量化股票A",
      "type": "股票型",
      "nav": 1.2001,
      "ret1w": 3.21,
      "ret1m": 6.3,
      "ret3m": 4.11,
      "ret6m": -11.35,
      "ret1y": -6.76,
      "ret2y": 2.26,
      "ret3y": 34.89
    },
    {
      "code": "970185",
      "name": "招商资管核心优势混合C",
      "type": "混合型",
      "nav": 0.9981,
      "ret1w": 4.89,
      "ret1m": 9.97,
      "ret3m": 5.1,
      "ret6m": -22.6,
      "ret1y": -27.32,
      "ret2y": -12.13,
      "ret3y": 8.08
    },
    {
      "code": "970184",
      "name": "招商资管核心优势混合A",
      "type": "混合型",
      "nav": 1.0628,
      "ret1w": 4.9,
      "ret1m": 9.99,
      "ret3m": 5.13,
      "ret6m": -22.53,
      "ret1y": -27.17,
      "ret2y": -11.79,
      "ret3y": 8.94
    },
    {
      "code": "970121",
      "name": "兴证资管金麒麟恒睿致远一年持有期混合C",
      "type": "混合型",
      "nav": 1.0291,
      "ret1w": 0.19,
      "ret1m": -0.14,
      "ret3m": -1.7,
      "ret6m": -5.6,
      "ret1y": -7.13,
      "ret2y": -4.93,
      "ret3y": 0.86
    },
    {
      "code": "970119",
      "name": "兴证资管金麒麟恒睿致远一年持有期混合A",
      "type": "混合型",
      "nav": 1.0051,
      "ret1w": 0.2,
      "ret1m": -0.12,
      "ret3m": -1.65,
      "ret6m": -5.46,
      "ret1y": -6.85,
      "ret2y": -4.36,
      "ret3y": 2.08
    },
    {
      "code": "970069",
      "name": "兴证资管金麒麟消费升级混合C",
      "type": "混合型",
      "nav": 0.6903,
      "ret1w": 0.28,
      "ret1m": -1.0,
      "ret3m": 0.6,
      "ret6m": -4.2,
      "ret1y": -9.05,
      "ret2y": -15.06,
      "ret3y": -0.13
    },
    {
      "code": "970067",
      "name": "兴证资管金麒麟消费升级混合A",
      "type": "混合型",
      "nav": 0.7087,
      "ret1w": 0.28,
      "ret1m": -0.98,
      "ret3m": 0.65,
      "ret6m": -4.07,
      "ret1y": -8.81,
      "ret2y": -14.62,
      "ret3y": 0.88
    },
    {
      "code": "959991",
      "name": "兴证资管金麒麟领先优势一年持有期混合A",
      "type": "混合型",
      "nav": 2.1207,
      "ret1w": 3.95,
      "ret1m": 11.81,
      "ret3m": 3.06,
      "ret6m": -25.92,
      "ret1y": -30.13,
      "ret2y": 12.69,
      "ret3y": 84.84
    },
    {
      "code": "952099",
      "name": "国泰海通君得鑫两年持有混合C",
      "type": "混合型",
      "nav": 2.3037,
      "ret1w": 2.62,
      "ret1m": 5.37,
      "ret3m": 5.35,
      "ret6m": -10.27,
      "ret1y": -12.6,
      "ret2y": 8.59,
      "ret3y": 47.6
    },
    {
      "code": "952035",
      "name": "国泰海通君得诚混合",
      "type": "混合型",
      "nav": 0.7058,
      "ret1w": 3.13,
      "ret1m": 4.89,
      "ret3m": 6.92,
      "ret6m": -5.86,
      "ret1y": -17.47,
      "ret2y": -13.1,
      "ret3y": -1.89
    },
    {
      "code": "952004",
      "name": "国泰海通君得明混合A",
      "type": "混合型",
      "nav": 3.9496,
      "ret1w": 2.46,
      "ret1m": 5.91,
      "ret3m": 7.68,
      "ret6m": -8.2,
      "ret1y": -10.14,
      "ret2y": 29.77,
      "ret3y": 91.87
    },
    {
      "code": "881007",
      "name": "招商资管智远成长混合C",
      "type": "混合型",
      "nav": 0.462,
      "ret1w": 1.38,
      "ret1m": 3.22,
      "ret3m": -0.58,
      "ret6m": -9.78,
      "ret1y": -15.1,
      "ret2y": 2.71,
      "ret3y": 25.48
    },
    {
      "code": "880007",
      "name": "招商资管智远成长混合A",
      "type": "混合型",
      "nav": 0.4713,
      "ret1w": 1.4,
      "ret1m": 3.22,
      "ret3m": -0.55,
      "ret6m": -9.7,
      "ret1y": -14.93,
      "ret2y": 3.13,
      "ret3y": 26.49
    },
    {
      "code": "770001",
      "name": "德邦优化A",
      "type": "混合型",
      "nav": 1.2685,
      "ret1w": 0.55,
      "ret1m": 0.84,
      "ret3m": 0.59,
      "ret6m": -1.77,
      "ret1y": -1.49,
      "ret2y": -1.58,
      "ret3y": 0.92
    },
    {
      "code": "762001",
      "name": "国金国鑫发起A",
      "type": "混合型",
      "nav": 1.0529,
      "ret1w": 0.21,
      "ret1m": -0.02,
      "ret3m": -0.73,
      "ret6m": -7.32,
      "ret1y": -3.85,
      "ret2y": -9.26,
      "ret3y": -0.12
    },
    {
      "code": "750005",
      "name": "安信平稳增长混合发起A",
      "type": "混合型",
      "nav": 1.1812,
      "ret1w": 0.58,
      "ret1m": 1.52,
      "ret3m": 2.97,
      "ret6m": -17.09,
      "ret1y": -28.14,
      "ret2y": -20.96,
      "ret3y": -16.55
    },
    {
      "code": "750001",
      "name": "安信灵活配置混合A",
      "type": "混合型",
      "nav": 2.83,
      "ret1w": 2.23,
      "ret1m": 7.13,
      "ret3m": 2.04,
      "ret6m": -7.54,
      "ret1y": -8.92,
      "ret2y": 2.48,
      "ret3y": 30.72
    },
    {
      "code": "740001",
      "name": "长安宏观策略混合A",
      "type": "混合型",
      "nav": 2.361,
      "ret1w": 5.64,
      "ret1m": 16.19,
      "ret3m": 8.2,
      "ret6m": -30.23,
      "ret1y": -42.09,
      "ret2y": 10.43,
      "ret3y": 83.45
    },
    {
      "code": "730002",
      "name": "方正富邦红利精选混合A",
      "type": "混合型",
      "nav": 1.5764,
      "ret1w": -0.53,
      "ret1m": -0.98,
      "ret3m": 0.38,
      "ret6m": 5.28,
      "ret1y": 6.96,
      "ret2y": 4.86,
      "ret3y": 5.46
    },
    {
      "code": "730001",
      "name": "方正富邦创新动力混合A",
      "type": "混合型",
      "nav": 0.5324,
      "ret1w": 7.1,
      "ret1m": 16.32,
      "ret3m": -2.31,
      "ret6m": -18.68,
      "ret1y": -26.54,
      "ret2y": -4.45,
      "ret3y": -13.91
    },
    {
      "code": "720001",
      "name": "财通价值动量混合A",
      "type": "混合型",
      "nav": 9.617,
      "ret1w": 4.58,
      "ret1m": 17.17,
      "ret3m": 6.03,
      "ret6m": -34.05,
      "ret1y": -33.85,
      "ret2y": 30.38,
      "ret3y": 128.27
    },
    {
      "code": "970205",
      "name": "兴证资管金麒麟兴享增利六个月持有期债券C",
      "type": "债券型",
      "nav": 1.0471,
      "ret1w": 0.25,
      "ret1m": 0.34,
      "ret3m": -0.37,
      "ret6m": -1.91,
      "ret1y": -2.82,
      "ret2y": -0.91,
      "ret3y": 1.76
    },
    {
      "code": "970204",
      "name": "兴证资管金麒麟兴享增利六个月持有期债券A",
      "type": "债券型",
      "nav": 1.095,
      "ret1w": 0.25,
      "ret1m": 0.35,
      "ret3m": -0.38,
      "ret6m": -1.89,
      "ret1y": -2.74,
      "ret2y": -0.71,
      "ret3y": 2.37
    },
    {
      "code": "970182",
      "name": "招商资管招朝鑫中短债债券C",
      "type": "债券型",
      "nav": 1.0666,
      "ret1w": 0.05,
      "ret1m": -0.04,
      "ret3m": -0.05,
      "ret6m": 0.25,
      "ret1y": 0.46,
      "ret2y": 1.41,
      "ret3y": 2.59
    },
    {
      "code": "970170",
      "name": "兴证资管金麒麟悦享添利30天滚动持有债券C",
      "type": "债券型",
      "nav": 1.1014,
      "ret1w": 0.02,
      "ret1m": -0.07,
      "ret3m": -0.03,
      "ret6m": 0.25,
      "ret1y": 0.49,
      "ret2y": 1.42,
      "ret3y": 3.62
    },
    {
      "code": "970168",
      "name": "兴证资管金麒麟悦享添利30天滚动持有债券A",
      "type": "债券型",
      "nav": 1.1114,
      "ret1w": 0.03,
      "ret1m": -0.06,
      "ret3m": -0.01,
      "ret6m": 0.31,
      "ret1y": 0.61,
      "ret2y": 1.63,
      "ret3y": 4.05
    },
    {
      "code": "970166",
      "name": "招商资管增益添彩一个月持有期中短债债券C",
      "type": "债券型",
      "nav": 1.0782,
      "ret1w": 0.04,
      "ret1m": 0.0,
      "ret3m": 0.04,
      "ret6m": 0.21,
      "ret1y": 0.48,
      "ret2y": 1.42,
      "ret3y": 2.6
    },
    {
      "code": "970165",
      "name": "招商资管增益添彩一个月持有期中短债债券A",
      "type": "债券型",
      "nav": 1.0934,
      "ret1w": 0.04,
      "ret1m": 0.01,
      "ret3m": 0.05,
      "ret6m": 0.28,
      "ret1y": 0.63,
      "ret2y": 1.73,
      "ret3y": 3.25
    },
    {
      "code": "952320",
      "name": "国泰海通君得盈债券C",
      "type": "债券型",
      "nav": 1.0071,
      "ret1w": 1.05,
      "ret1m": 1.98,
      "ret3m": 0.89,
      "ret6m": -6.13,
      "ret1y": -8.08,
      "ret2y": -0.22,
      "ret3y": 4.81
    },
    {
      "code": "952024",
      "name": "国泰海通君得盛债券A",
      "type": "债券型",
      "nav": 1.1587,
      "ret1w": 1.41,
      "ret1m": 2.68,
      "ret3m": 0.99,
      "ret6m": -5.64,
      "ret1y": -7.84,
      "ret2y": -3.22,
      "ret3y": -0.46
    },
    {
      "code": "952020",
      "name": "国泰海通君得盈债券A",
      "type": "债券型",
      "nav": 1.0144,
      "ret1w": 1.06,
      "ret1m": 1.99,
      "ret3m": 0.92,
      "ret6m": -6.04,
      "ret1y": -7.89,
      "ret2y": 0.19,
      "ret3y": 5.65
    },
    {
      "code": "952001",
      "name": "国泰海通君得利短债A",
      "type": "债券型",
      "nav": 1.0436,
      "ret1w": 0.01,
      "ret1m": -0.09,
      "ret3m": -0.1,
      "ret6m": 0.18,
      "ret1y": 0.49,
      "ret2y": 1.48,
      "ret3y": 3.29
    },
    {
      "code": "890011",
      "name": "长江聚利债券型A",
      "type": "债券型",
      "nav": 1.1052,
      "ret1w": 0.93,
      "ret1m": 2.15,
      "ret3m": 0.98,
      "ret6m": -5.72,
      "ret1y": -8.5,
      "ret2y": -6.13,
      "ret3y": 0.31
    },
    {
      "code": "890005",
      "name": "长江尊利债券A",
      "type": "债券型",
      "nav": 1.1995,
      "ret1w": 0.08,
      "ret1m": 0.0,
      "ret3m": -0.03,
      "ret6m": -1.58,
      "ret1y": -2.06,
      "ret2y": 0.98,
      "ret3y": 9.56
    },
    {
      "code": "881013",
      "name": "招商资管智远增利债券C",
      "type": "债券型",
      "nav": 1.1204,
      "ret1w": 0.56,
      "ret1m": 0.74,
      "ret3m": 0.57,
      "ret6m": -1.86,
      "ret1y": -2.58,
      "ret2y": 1.1,
      "ret3y": 7.1
    },
    {
      "code": "881012",
      "name": "招商资管智远增利债券A",
      "type": "债券型",
      "nav": 1.1918,
      "ret1w": 0.56,
      "ret1m": 0.74,
      "ret3m": 0.61,
      "ret6m": -1.76,
      "ret1y": -2.39,
      "ret2y": 1.51,
      "ret3y": 7.99
    },
    {
      "code": "539002",
      "name": "建信新兴市场混合(QDII)A",
      "type": "QDII",
      "nav": 1.656,
      "ret1w": null,
      "ret1m": 7.53,
      "ret3m": -24.0,
      "ret6m": -30.8,
      "ret1y": -35.61,
      "ret2y": 17.95,
      "ret3y": 70.72
    },
    {
      "code": "519696",
      "name": "交银环球精选混合(QDII)A",
      "type": "QDII",
      "nav": 2.8122,
      "ret1w": 1.37,
      "ret1m": 3.97,
      "ret3m": -5.35,
      "ret6m": -6.05,
      "ret1y": -4.4,
      "ret2y": 0.75,
      "ret3y": 22.07
    },
    {
      "code": "519601",
      "name": "海富通中国海外混合",
      "type": "QDII",
      "nav": 1.5806,
      "ret1w": 1.31,
      "ret1m": 0.23,
      "ret3m": -4.09,
      "ret6m": -15.94,
      "ret1y": -27.75,
      "ret2y": -11.18,
      "ret3y": 15.57
    },
    {
      "code": "501312",
      "name": "华宝海外科技股票(QDII-LOF)A",
      "type": "QDII",
      "nav": 2.0226,
      "ret1w": 3.0,
      "ret1m": 8.27,
      "ret3m": -14.9,
      "ret6m": -17.6,
      "ret1y": -13.26,
      "ret2y": 0.58,
      "ret3y": 22.69
    },
    {
      "code": "501300",
      "name": "海富通全球收益债券人民币",
      "type": "QDII",
      "nav": 0.925,
      "ret1w": -0.34,
      "ret1m": 0.04,
      "ret3m": 0.42,
      "ret6m": -1.49,
      "ret1y": -2.0,
      "ret2y": -5.73,
      "ret3y": -3.17
    },
    {
      "code": "501226",
      "name": "长城全球新能源车股票发起式(QDII)A",
      "type": "QDII",
      "nav": 2.1169,
      "ret1w": 2.96,
      "ret1m": 3.56,
      "ret3m": -13.09,
      "ret6m": -20.91,
      "ret1y": -26.18,
      "ret2y": 10.26,
      "ret3y": 48.82
    },
    {
      "code": "486002",
      "name": "工银全球精选股票(QDII)",
      "type": "QDII",
      "nav": 4.229,
      "ret1w": 1.46,
      "ret1m": 4.55,
      "ret3m": -5.18,
      "ret6m": -9.13,
      "ret1y": -9.35,
      "ret2y": -4.73,
      "ret3y": 5.65
    },
    {
      "code": "460010",
      "name": "华泰柏瑞亚洲领导企业混合",
      "type": "QDII",
      "nav": 0.723,
      "ret1w": 5.7,
      "ret1m": 2.84,
      "ret3m": -9.17,
      "ret6m": -27.77,
      "ret1y": -26.9,
      "ret2y": -37.78,
      "ret3y": -20.02
    },
    {
      "code": "457001",
      "name": "国富亚洲机会股票(QDII)A",
      "type": "QDII",
      "nav": 2.0604,
      "ret1w": 3.28,
      "ret1m": 5.48,
      "ret3m": -19.79,
      "ret6m": -28.54,
      "ret1y": -34.75,
      "ret2y": 20.13,
      "ret3y": 82.85
    },
    {
      "code": "378546",
      "name": "摩根全球天然资源混合(QDII)A",
      "type": "QDII",
      "nav": 1.3978,
      "ret1w": 2.32,
      "ret1m": 4.58,
      "ret3m": -10.24,
      "ret6m": -14.72,
      "ret1y": -7.3,
      "ret2y": 9.52,
      "ret3y": 34.51
    },
    {
      "code": "378006",
      "name": "摩根全球新兴市场混合(QDII)A",
      "type": "QDII",
      "nav": 1.4805,
      "ret1w": 2.15,
      "ret1m": 3.28,
      "ret3m": -8.1,
      "ret6m": -14.44,
      "ret1y": -13.79,
      "ret2y": 4.54,
      "ret3y": 33.13
    },
    {
      "code": "377016",
      "name": "摩根亚太优势混合(QDII)A",
      "type": "QDII",
      "nav": 1.113,
      "ret1w": 1.7,
      "ret1m": 2.7,
      "ret3m": -7.34,
      "ret6m": -16.58,
      "ret1y": -18.08,
      "ret2y": -4.45,
      "ret3y": 14.32
    },
    {
      "code": "320017",
      "name": "诺安全球收益不动产(QDII)A",
      "type": "QDII",
      "nav": 1.286,
      "ret1w": 0.39,
      "ret1m": 2.88,
      "ret3m": 2.88,
      "ret6m": -2.21,
      "ret1y": -3.02,
      "ret2y": 4.21,
      "ret3y": -10.87
    },
    {
      "code": "320013",
      "name": "诺安全球黄金(QDII-FOF)A",
      "type": "QDII",
      "nav": 1.738,
      "ret1w": 1.7,
      "ret1m": 2.6,
      "ret3m": -9.95,
      "ret6m": -20.86,
      "ret1y": -19.09,
      "ret2y": -17.08,
      "ret3y": 22.07
    },
    {
      "code": "270023",
      "name": "广发全球精选股票(QDII)人民币A",
      "type": "QDII",
      "nav": 5.008,
      "ret1w": 2.79,
      "ret1m": 3.8,
      "ret3m": -12.16,
      "ret6m": -20.89,
      "ret1y": -25.9,
      "ret2y": 7.39,
      "ret3y": 30.39
    },
    {
      "code": "952303",
      "name": "国泰海通中债1-3年政金债C",
      "type": "指数型",
      "nav": 1.0129,
      "ret1w": 0.11,
      "ret1m": -0.05,
      "ret3m": 0.06,
      "ret6m": 0.55,
      "ret1y": 0.87,
      "ret2y": 2.42,
      "ret3y": 3.58
    },
    {
      "code": "952003",
      "name": "国泰海通中债1-3年政金债A",
      "type": "指数型",
      "nav": 1.0005,
      "ret1w": 0.1,
      "ret1m": -0.06,
      "ret3m": 0.05,
      "ret6m": 0.57,
      "ret1y": 0.87,
      "ret2y": 2.47,
      "ret3y": 3.73
    },
    {
      "code": "740101",
      "name": "长安沪深300非周期A",
      "type": "指数型",
      "nav": 1.241,
      "ret1w": 1.89,
      "ret1m": 5.26,
      "ret3m": 4.2,
      "ret6m": -13.22,
      "ret1y": -21.11,
      "ret2y": -11.55,
      "ret3y": 1.97
    },
    {
      "code": "700002",
      "name": "平安深证300指数增强",
      "type": "指数型",
      "nav": 2.289,
      "ret1w": 2.92,
      "ret1m": 6.37,
      "ret3m": 2.19,
      "ret6m": -20.33,
      "ret1y": -25.54,
      "ret2y": -12.5,
      "ret3y": 8.18
    },
    {
      "code": "690008",
      "name": "民生中证内地资源主题指数A",
      "type": "指数型",
      "nav": 1.3805,
      "ret1w": 0.8,
      "ret1m": 2.37,
      "ret3m": -4.73,
      "ret6m": -20.82,
      "ret1y": -19.58,
      "ret2y": -7.04,
      "ret3y": 31.6
    },
    {
      "code": "673101",
      "name": "西部利得沪深300指数增强C",
      "type": "指数型",
      "nav": 1.8687,
      "ret1w": 1.53,
      "ret1m": 3.89,
      "ret3m": 1.98,
      "ret6m": -13.59,
      "ret1y": -15.12,
      "ret2y": -3.85,
      "ret3y": 10.9
    },
    {
      "code": "673100",
      "name": "西部利得沪深300指数增强A",
      "type": "指数型",
      "nav": 1.9241,
      "ret1w": 1.53,
      "ret1m": 3.9,
      "ret3m": 2.02,
      "ret6m": -13.51,
      "ret1y": -14.95,
      "ret2y": -3.47,
      "ret3y": 11.79
    },
    {
      "code": "660011",
      "name": "农银中证500指数A",
      "type": "指数型",
      "nav": 1.7105,
      "ret1w": 3.89,
      "ret1m": 6.83,
      "ret3m": 4.6,
      "ret6m": -16.54,
      "ret1y": -20.17,
      "ret2y": -5.58,
      "ret3y": 13.23
    },
    {
      "code": "660008",
      "name": "农银沪深300指数A",
      "type": "指数型",
      "nav": 1.6204,
      "ret1w": 1.2,
      "ret1m": 3.75,
      "ret3m": 3.07,
      "ret6m": -10.23,
      "ret1y": -14.32,
      "ret2y": -7.33,
      "ret3y": 7.74
    },
    {
      "code": "590007",
      "name": "中邮中证500指数增强A",
      "type": "指数型",
      "nav": 1.4464,
      "ret1w": 3.06,
      "ret1m": 5.19,
      "ret3m": 2.83,
      "ret6m": -9.77,
      "ret1y": -11.86,
      "ret2y": -0.54,
      "ret3y": 21.87
    },
    {
      "code": "585001",
      "name": "东吴中证新兴指数",
      "type": "指数型",
      "nav": 1.5707,
      "ret1w": 2.94,
      "ret1m": 9.11,
      "ret3m": 5.39,
      "ret6m": -21.14,
      "ret1y": -29.23,
      "ret2y": -10.38,
      "ret3y": 14.16
    },
    {
      "code": "540012",
      "name": "汇丰晋信恒生龙头指数A",
      "type": "指数型",
      "nav": 2.029,
      "ret1w": 0.01,
      "ret1m": 1.83,
      "ret3m": 1.23,
      "ret6m": -6.99,
      "ret1y": -5.85,
      "ret2y": -6.79,
      "ret3y": 8.95
    },
    {
      "code": "539003",
      "name": "建信富时100指数(QDII)A人民币",
      "type": "指数型",
      "nav": 1.4606,
      "ret1w": 0.72,
      "ret1m": 3.32,
      "ret3m": -1.34,
      "ret6m": -4.5,
      "ret1y": -1.58,
      "ret2y": 5.03,
      "ret3y": 27.22
    },
    {
      "code": "539001",
      "name": "建信纳斯达克100指数(QDII)A人民币",
      "type": "指数型",
      "nav": 3.1216,
      "ret1w": null,
      "ret1m": 6.09,
      "ret3m": -9.12,
      "ret6m": -9.92,
      "ret1y": -11.35,
      "ret2y": -0.08,
      "ret3y": 17.27
    },
    {
      "code": "530018",
      "name": "建信深证100指数增强",
      "type": "指数型",
      "nav": 2.2572,
      "ret1w": 2.22,
      "ret1m": 5.6,
      "ret3m": 2.25,
      "ret6m": -19.02,
      "ret1y": -26.92,
      "ret2y": -13.19,
      "ret3y": 7.53
    },
    {
      "code": "970195",
      "name": "兴证资管金麒麟3个月(FOF)C",
      "type": "XZZGJQL3GYFOFC",
      "nav": 0.8896,
      "ret1w": 0.15,
      "ret1m": -3.74,
      "ret3m": -10.62,
      "ret6m": -24.59,
      "ret1y": -31.59,
      "ret2y": -17.83,
      "ret3y": 3.44
    },
    {
      "code": "970194",
      "name": "兴证资管金麒麟3个月(FOF)A",
      "type": "XZZGJQL3GYFOFA",
      "nav": 0.8929,
      "ret1w": 0.16,
      "ret1m": -3.73,
      "ret3m": -10.59,
      "ret6m": -24.41,
      "ret1y": -31.41,
      "ret2y": -17.73,
      "ret3y": 3.15
    },
    {
      "code": "952313",
      "name": "国泰海通君得益三个月持有混合(FOF)C",
      "type": "GTHTJDYSGYCYHHFOFC",
      "nav": 1.2017,
      "ret1w": 4.03,
      "ret1m": 2.77,
      "ret3m": -1.09,
      "ret6m": -15.39,
      "ret1y": -23.36,
      "ret2y": -11.44,
      "ret3y": 6.64
    },
    {
      "code": "952013",
      "name": "国泰海通君得益三个月持有混合(FOF)A",
      "type": "GTHTJDYSGYCYHHFOFA",
      "nav": 1.2303,
      "ret1w": 4.03,
      "ret1m": 2.77,
      "ret3m": -1.06,
      "ret6m": -15.31,
      "ret1y": -23.21,
      "ret2y": -11.09,
      "ret3y": 7.49
    },
    {
      "code": "890008",
      "name": "长江智选3个月持有混合(FOF)A",
      "type": "CJZX3GYCYHHFOFA",
      "nav": 1.6389,
      "ret1w": 9.22,
      "ret1m": 5.29,
      "ret3m": -4.21,
      "ret6m": -20.12,
      "ret1y": -28.94,
      "ret2y": -11.45,
      "ret3y": 15.48
    },
    {
      "code": "881011",
      "name": "招商资管睿丰三个月持有期债券C",
      "type": "ZSZGRFSGYCYQZQC",
      "nav": 1.1521,
      "ret1w": 0.24,
      "ret1m": 0.01,
      "ret3m": -0.24,
      "ret6m": -1.26,
      "ret1y": -1.44,
      "ret2y": 0.59,
      "ret3y": 4.33
    },
    {
      "code": "881010",
      "name": "招商资管睿丰三个月持有期债券A",
      "type": "ZSZGRFSGYCYQZQA",
      "nav": 1.1727,
      "ret1w": 0.25,
      "ret1m": 0.03,
      "ret3m": -0.21,
      "ret6m": -1.18,
      "ret1y": -1.28,
      "ret2y": 0.91,
      "ret3y": 4.98
    },
    {
      "code": "880002",
      "name": "招商资管招朝鑫中短债债券A",
      "type": "ZSZGZCXZDZZQA",
      "nav": 1.0875,
      "ret1w": 0.06,
      "ret1m": -0.03,
      "ret3m": -0.01,
      "ret6m": 0.34,
      "ret1y": 0.62,
      "ret2y": 1.72,
      "ret3y": 3.19
    },
    {
      "code": "750003",
      "name": "安信目标收益债券C",
      "type": "AXMBSYZQC",
      "nav": 1.4079,
      "ret1w": 0.04,
      "ret1m": -0.16,
      "ret3m": -0.2,
      "ret6m": -0.11,
      "ret1y": -0.13,
      "ret2y": 0.33,
      "ret3y": 3.84
    },
    {
      "code": "750002",
      "name": "安信目标收益债券A",
      "type": "AXMBSYZQA",
      "nav": 1.4615,
      "ret1w": 0.04,
      "ret1m": -0.16,
      "ret3m": -0.16,
      "ret6m": -0.01,
      "ret1y": 0.08,
      "ret2y": 0.73,
      "ret3y": 4.67
    },
    {
      "code": "720003",
      "name": "财通收益增强债券A",
      "type": "CTSYZQZQA",
      "nav": 1.8805,
      "ret1w": 2.48,
      "ret1m": 5.43,
      "ret3m": 1.66,
      "ret6m": -11.8,
      "ret1y": -8.71,
      "ret2y": 8.97,
      "ret3y": 31.78
    },
    {
      "code": "720002",
      "name": "财通可转债债券A",
      "type": "CTKZZZQA",
      "nav": 0.994,
      "ret1w": 2.61,
      "ret1m": 6.44,
      "ret3m": -1.07,
      "ret6m": -21.09,
      "ret1y": -19.81,
      "ret2y": -13.06,
      "ret3y": 7.12
    }
  ],
  "fundHistories": {
    "671030": [
      {
        "date": "2026-11-03",
        "nav": 3.6243
      },
      {
        "date": "2026-11-04",
        "nav": 3.9317
      },
      {
        "date": "2026-11-05",
        "nav": 4.0435
      },
      {
        "date": "2026-11-06",
        "nav": 3.9103
      },
      {
        "date": "2026-11-09",
        "nav": 3.9763
      },
      {
        "date": "2026-11-10",
        "nav": 4.1531
      },
      {
        "date": "2026-11-11",
        "nav": 4.1941
      },
      {
        "date": "2026-11-12",
        "nav": 4.0547
      },
      {
        "date": "2026-11-13",
        "nav": 3.9422
      },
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
      }
    ],
    "580008": [
      {
        "date": "2026-11-03",
        "nav": 2.6406
      },
      {
        "date": "2026-11-04",
        "nav": 2.8876
      },
      {
        "date": "2026-11-05",
        "nav": 2.8472
      },
      {
        "date": "2026-11-06",
        "nav": 2.7114
      },
      {
        "date": "2026-11-09",
        "nav": 2.7247
      },
      {
        "date": "2026-11-10",
        "nav": 2.7698
      },
      {
        "date": "2026-11-11",
        "nav": 2.9077
      },
      {
        "date": "2026-11-12",
        "nav": 2.8623
      },
      {
        "date": "2026-11-13",
        "nav": 2.7462
      },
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
      }
    ],
    "540010": [
      {
        "date": "2026-11-03",
        "nav": 3.0113
      },
      {
        "date": "2026-11-04",
        "nav": 3.3183
      },
      {
        "date": "2026-11-05",
        "nav": 3.2882
      },
      {
        "date": "2026-11-06",
        "nav": 3.105
      },
      {
        "date": "2026-11-09",
        "nav": 3.1523
      },
      {
        "date": "2026-11-10",
        "nav": 3.2385
      },
      {
        "date": "2026-11-11",
        "nav": 3.6009
      },
      {
        "date": "2026-11-12",
        "nav": 3.55
      },
      {
        "date": "2026-11-13",
        "nav": 3.2856
      },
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
      }
    ],
    "540009": [
      {
        "date": "2026-11-03",
        "nav": 0.7703
      },
      {
        "date": "2026-11-04",
        "nav": 0.7603
      },
      {
        "date": "2026-11-05",
        "nav": 0.7718
      },
      {
        "date": "2026-11-06",
        "nav": 0.7752
      },
      {
        "date": "2026-11-09",
        "nav": 0.7708
      },
      {
        "date": "2026-11-10",
        "nav": 0.7694
      },
      {
        "date": "2026-11-11",
        "nav": 0.7554
      },
      {
        "date": "2026-11-12",
        "nav": 0.7561
      },
      {
        "date": "2026-11-13",
        "nav": 0.7682
      },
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
      }
    ],
    "540008": [
      {
        "date": "2026-11-03",
        "nav": 1.9796
      },
      {
        "date": "2026-11-04",
        "nav": 2.0372
      },
      {
        "date": "2026-11-05",
        "nav": 2.139
      },
      {
        "date": "2026-11-06",
        "nav": 2.1093
      },
      {
        "date": "2026-11-09",
        "nav": 2.0587
      },
      {
        "date": "2026-11-10",
        "nav": 2.0589
      },
      {
        "date": "2026-11-11",
        "nav": 2.0244
      },
      {
        "date": "2026-11-12",
        "nav": 1.9904
      },
      {
        "date": "2026-11-13",
        "nav": 1.9441
      },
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
      }
    ],
    "540007": [
      {
        "date": "2026-11-03",
        "nav": 2.6034
      },
      {
        "date": "2026-11-04",
        "nav": 2.6659
      },
      {
        "date": "2026-11-05",
        "nav": 2.7511
      },
      {
        "date": "2026-11-06",
        "nav": 2.7049
      },
      {
        "date": "2026-11-09",
        "nav": 2.6832
      },
      {
        "date": "2026-11-10",
        "nav": 2.711
      },
      {
        "date": "2026-11-11",
        "nav": 2.7006
      },
      {
        "date": "2026-11-12",
        "nav": 2.6597
      },
      {
        "date": "2026-11-13",
        "nav": 2.6262
      },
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
      }
    ],
    "540006": [
      {
        "date": "2026-11-03",
        "nav": 5.3814
      },
      {
        "date": "2026-11-04",
        "nav": 5.4869
      },
      {
        "date": "2026-11-05",
        "nav": 5.5333
      },
      {
        "date": "2026-11-06",
        "nav": 5.4671
      },
      {
        "date": "2026-11-09",
        "nav": 5.4013
      },
      {
        "date": "2026-11-10",
        "nav": 5.399
      },
      {
        "date": "2026-11-11",
        "nav": 5.3769
      },
      {
        "date": "2026-11-12",
        "nav": 5.2924
      },
      {
        "date": "2026-11-13",
        "nav": 5.2623
      },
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
      }
    ],
    "519975": [
      {
        "date": "2026-11-03",
        "nav": 1.604
      },
      {
        "date": "2026-11-04",
        "nav": 1.68
      },
      {
        "date": "2026-11-05",
        "nav": 1.715
      },
      {
        "date": "2026-11-06",
        "nav": 1.671
      },
      {
        "date": "2026-11-09",
        "nav": 1.667
      },
      {
        "date": "2026-11-10",
        "nav": 1.688
      },
      {
        "date": "2026-11-11",
        "nav": 1.712
      },
      {
        "date": "2026-11-12",
        "nav": 1.685
      },
      {
        "date": "2026-11-13",
        "nav": 1.643
      },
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
      }
    ],
    "519965": [
      {
        "date": "2026-11-03",
        "nav": 1.0973
      },
      {
        "date": "2026-11-04",
        "nav": 1.1503
      },
      {
        "date": "2026-11-05",
        "nav": 1.1628
      },
      {
        "date": "2026-11-06",
        "nav": 1.1281
      },
      {
        "date": "2026-11-09",
        "nav": 1.1247
      },
      {
        "date": "2026-11-10",
        "nav": 1.1314
      },
      {
        "date": "2026-11-11",
        "nav": 1.1528
      },
      {
        "date": "2026-11-12",
        "nav": 1.1367
      },
      {
        "date": "2026-11-13",
        "nav": 1.1062
      },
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
      }
    ],
    "519935": [
      {
        "date": "2026-11-03",
        "nav": 2.45
      },
      {
        "date": "2026-11-04",
        "nav": 2.599
      },
      {
        "date": "2026-11-05",
        "nav": 2.631
      },
      {
        "date": "2026-11-06",
        "nav": 2.557
      },
      {
        "date": "2026-11-09",
        "nav": 2.549
      },
      {
        "date": "2026-11-10",
        "nav": 2.579
      },
      {
        "date": "2026-11-11",
        "nav": 2.648
      },
      {
        "date": "2026-11-12",
        "nav": 2.622
      },
      {
        "date": "2026-11-13",
        "nav": 2.548
      },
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
      }
    ],
    "519714": [
      {
        "date": "2026-11-03",
        "nav": 1.168
      },
      {
        "date": "2026-11-04",
        "nav": 1.167
      },
      {
        "date": "2026-11-05",
        "nav": 1.187
      },
      {
        "date": "2026-11-06",
        "nav": 1.175
      },
      {
        "date": "2026-11-09",
        "nav": 1.166
      },
      {
        "date": "2026-11-10",
        "nav": 1.165
      },
      {
        "date": "2026-11-11",
        "nav": 1.145
      },
      {
        "date": "2026-11-12",
        "nav": 1.146
      },
      {
        "date": "2026-11-13",
        "nav": 1.159
      },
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
      }
    ],
    "519673": [
      {
        "date": "2026-11-03",
        "nav": 2.213
      },
      {
        "date": "2026-11-04",
        "nav": 2.259
      },
      {
        "date": "2026-11-05",
        "nav": 2.325
      },
      {
        "date": "2026-11-06",
        "nav": 2.284
      },
      {
        "date": "2026-11-09",
        "nav": 2.264
      },
      {
        "date": "2026-11-10",
        "nav": 2.289
      },
      {
        "date": "2026-11-11",
        "nav": 2.298
      },
      {
        "date": "2026-11-12",
        "nav": 2.274
      },
      {
        "date": "2026-11-13",
        "nav": 2.225
      },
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
      }
    ],
    "519606": [
      {
        "date": "2026-11-03",
        "nav": 1.0445
      },
      {
        "date": "2026-11-04",
        "nav": 1.2027
      },
      {
        "date": "2026-11-05",
        "nav": 1.2377
      },
      {
        "date": "2026-11-06",
        "nav": 1.2109
      },
      {
        "date": "2026-11-09",
        "nav": 1.2027
      },
      {
        "date": "2026-11-10",
        "nav": 1.2195
      },
      {
        "date": "2026-11-11",
        "nav": 1.2662
      },
      {
        "date": "2026-11-12",
        "nav": 1.266
      },
      {
        "date": "2026-11-13",
        "nav": 1.2278
      },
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
      }
    ],
    "519193": [
      {
        "date": "2026-11-03",
        "nav": 1.9547
      },
      {
        "date": "2026-11-04",
        "nav": 1.9381
      },
      {
        "date": "2026-11-05",
        "nav": 1.9582
      },
      {
        "date": "2026-11-06",
        "nav": 1.9555
      },
      {
        "date": "2026-11-09",
        "nav": 1.936
      },
      {
        "date": "2026-11-10",
        "nav": 1.9277
      },
      {
        "date": "2026-11-11",
        "nav": 1.9086
      },
      {
        "date": "2026-11-12",
        "nav": 1.8971
      },
      {
        "date": "2026-11-13",
        "nav": 1.9039
      },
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
      }
    ],
    "501219": [
      {
        "date": "2026-11-03",
        "nav": 1.3617
      },
      {
        "date": "2026-11-04",
        "nav": 1.4218
      },
      {
        "date": "2026-11-05",
        "nav": 1.4458
      },
      {
        "date": "2026-11-06",
        "nav": 1.4145
      },
      {
        "date": "2026-11-09",
        "nav": 1.4138
      },
      {
        "date": "2026-11-10",
        "nav": 1.4272
      },
      {
        "date": "2026-11-11",
        "nav": 1.4592
      },
      {
        "date": "2026-11-12",
        "nav": 1.448
      },
      {
        "date": "2026-11-13",
        "nav": 1.4092
      },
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
      }
    ],
    "501201": [
      {
        "date": "2026-11-03",
        "nav": 1.3603
      },
      {
        "date": "2026-11-04",
        "nav": 1.5015
      },
      {
        "date": "2026-11-05",
        "nav": 1.4869
      },
      {
        "date": "2026-11-06",
        "nav": 1.4038
      },
      {
        "date": "2026-11-09",
        "nav": 1.4177
      },
      {
        "date": "2026-11-10",
        "nav": 1.4563
      },
      {
        "date": "2026-11-11",
        "nav": 1.5467
      },
      {
        "date": "2026-11-12",
        "nav": 1.5186
      },
      {
        "date": "2026-11-13",
        "nav": 1.415
      },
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
      }
    ],
    "450009": [
      {
        "date": "2026-11-03",
        "nav": 2.5596
      },
      {
        "date": "2026-11-04",
        "nav": 2.5917
      },
      {
        "date": "2026-11-05",
        "nav": 2.6223
      },
      {
        "date": "2026-11-06",
        "nav": 2.5959
      },
      {
        "date": "2026-11-09",
        "nav": 2.5908
      },
      {
        "date": "2026-11-10",
        "nav": 2.6046
      },
      {
        "date": "2026-11-11",
        "nav": 2.6006
      },
      {
        "date": "2026-11-12",
        "nav": 2.574
      },
      {
        "date": "2026-11-13",
        "nav": 2.5663
      },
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
      }
    ],
    "399011": [
      {
        "date": "2026-11-03",
        "nav": 0.872
      },
      {
        "date": "2026-11-04",
        "nav": 0.94
      },
      {
        "date": "2026-11-05",
        "nav": 0.971
      },
      {
        "date": "2026-11-06",
        "nav": 0.947
      },
      {
        "date": "2026-11-09",
        "nav": 0.946
      },
      {
        "date": "2026-11-10",
        "nav": 0.949
      },
      {
        "date": "2026-11-11",
        "nav": 0.944
      },
      {
        "date": "2026-11-12",
        "nav": 0.945
      },
      {
        "date": "2026-11-13",
        "nav": 0.92
      },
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
      }
    ],
    "376510": [
      {
        "date": "2026-11-03",
        "nav": 2.433
      },
      {
        "date": "2026-11-04",
        "nav": 2.4118
      },
      {
        "date": "2026-11-05",
        "nav": 2.4182
      },
      {
        "date": "2026-11-06",
        "nav": 2.4227
      },
      {
        "date": "2026-11-09",
        "nav": 2.4148
      },
      {
        "date": "2026-11-10",
        "nav": 2.4033
      },
      {
        "date": "2026-11-11",
        "nav": 2.377
      },
      {
        "date": "2026-11-12",
        "nav": 2.3746
      },
      {
        "date": "2026-11-13",
        "nav": 2.3994
      },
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
      }
    ],
    "360001": [
      {
        "date": "2026-11-03",
        "nav": 1.1499
      },
      {
        "date": "2026-11-04",
        "nav": 1.1935
      },
      {
        "date": "2026-11-05",
        "nav": 1.2116
      },
      {
        "date": "2026-11-06",
        "nav": 1.1936
      },
      {
        "date": "2026-11-09",
        "nav": 1.1989
      },
      {
        "date": "2026-11-10",
        "nav": 1.2123
      },
      {
        "date": "2026-11-11",
        "nav": 1.2288
      },
      {
        "date": "2026-11-12",
        "nav": 1.2135
      },
      {
        "date": "2026-11-13",
        "nav": 1.1933
      },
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
      }
    ],
    "970185": [
      {
        "date": "2026-11-03",
        "nav": 0.9334
      },
      {
        "date": "2026-11-04",
        "nav": 0.995
      },
      {
        "date": "2026-11-05",
        "nav": 0.9969
      },
      {
        "date": "2026-11-06",
        "nav": 0.965
      },
      {
        "date": "2026-11-09",
        "nav": 0.9686
      },
      {
        "date": "2026-11-10",
        "nav": 0.9751
      },
      {
        "date": "2026-11-11",
        "nav": 0.9964
      },
      {
        "date": "2026-11-12",
        "nav": 0.9867
      },
      {
        "date": "2026-11-13",
        "nav": 0.9517
      },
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
      }
    ],
    "970184": [
      {
        "date": "2026-11-03",
        "nav": 0.9936
      },
      {
        "date": "2026-11-04",
        "nav": 1.0592
      },
      {
        "date": "2026-11-05",
        "nav": 1.0612
      },
      {
        "date": "2026-11-06",
        "nav": 1.0272
      },
      {
        "date": "2026-11-09",
        "nav": 1.0311
      },
      {
        "date": "2026-11-10",
        "nav": 1.038
      },
      {
        "date": "2026-11-11",
        "nav": 1.0608
      },
      {
        "date": "2026-11-12",
        "nav": 1.0504
      },
      {
        "date": "2026-11-13",
        "nav": 1.0132
      },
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
      }
    ],
    "970121": [
      {
        "date": "2026-11-03",
        "nav": 1.0451
      },
      {
        "date": "2026-11-04",
        "nav": 1.0498
      },
      {
        "date": "2026-11-05",
        "nav": 1.0533
      },
      {
        "date": "2026-11-06",
        "nav": 1.05
      },
      {
        "date": "2026-11-09",
        "nav": 1.0473
      },
      {
        "date": "2026-11-10",
        "nav": 1.0476
      },
      {
        "date": "2026-11-11",
        "nav": 1.0442
      },
      {
        "date": "2026-11-12",
        "nav": 1.0416
      },
      {
        "date": "2026-11-13",
        "nav": 1.0401
      },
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
      }
    ],
    "970119": [
      {
        "date": "2026-11-03",
        "nav": 1.0203
      },
      {
        "date": "2026-11-04",
        "nav": 1.0249
      },
      {
        "date": "2026-11-05",
        "nav": 1.0283
      },
      {
        "date": "2026-11-06",
        "nav": 1.0252
      },
      {
        "date": "2026-11-09",
        "nav": 1.0225
      },
      {
        "date": "2026-11-10",
        "nav": 1.0228
      },
      {
        "date": "2026-11-11",
        "nav": 1.0196
      },
      {
        "date": "2026-11-12",
        "nav": 1.017
      },
      {
        "date": "2026-11-13",
        "nav": 1.0156
      },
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
      }
    ],
    "970069": [
      {
        "date": "2026-11-03",
        "nav": 0.7032
      },
      {
        "date": "2026-11-04",
        "nav": 0.7109
      },
      {
        "date": "2026-11-05",
        "nav": 0.7248
      },
      {
        "date": "2026-11-06",
        "nav": 0.7201
      },
      {
        "date": "2026-11-09",
        "nav": 0.7145
      },
      {
        "date": "2026-11-10",
        "nav": 0.7145
      },
      {
        "date": "2026-11-11",
        "nav": 0.7111
      },
      {
        "date": "2026-11-12",
        "nav": 0.706
      },
      {
        "date": "2026-11-13",
        "nav": 0.7084
      },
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
      }
    ],
    "970067": [
      {
        "date": "2026-11-03",
        "nav": 0.7216
      },
      {
        "date": "2026-11-04",
        "nav": 0.7296
      },
      {
        "date": "2026-11-05",
        "nav": 0.7437
      },
      {
        "date": "2026-11-06",
        "nav": 0.739
      },
      {
        "date": "2026-11-09",
        "nav": 0.7332
      },
      {
        "date": "2026-11-10",
        "nav": 0.7333
      },
      {
        "date": "2026-11-11",
        "nav": 0.7298
      },
      {
        "date": "2026-11-12",
        "nav": 0.7245
      },
      {
        "date": "2026-11-13",
        "nav": 0.727
      },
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
      }
    ],
    "959991": [
      {
        "date": "2026-11-03",
        "nav": 1.9445
      },
      {
        "date": "2026-11-04",
        "nav": 2.0591
      },
      {
        "date": "2026-11-05",
        "nav": 2.0271
      },
      {
        "date": "2026-11-06",
        "nav": 1.9338
      },
      {
        "date": "2026-11-09",
        "nav": 1.9521
      },
      {
        "date": "2026-11-10",
        "nav": 1.9691
      },
      {
        "date": "2026-11-11",
        "nav": 2.0428
      },
      {
        "date": "2026-11-12",
        "nav": 2.0235
      },
      {
        "date": "2026-11-13",
        "nav": 1.9624
      },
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
      }
    ],
    "952099": [
      {
        "date": "2026-11-03",
        "nav": 2.2185
      },
      {
        "date": "2026-11-04",
        "nav": 2.3344
      },
      {
        "date": "2026-11-05",
        "nav": 2.4164
      },
      {
        "date": "2026-11-06",
        "nav": 2.3767
      },
      {
        "date": "2026-11-09",
        "nav": 2.3685
      },
      {
        "date": "2026-11-10",
        "nav": 2.4122
      },
      {
        "date": "2026-11-11",
        "nav": 2.3956
      },
      {
        "date": "2026-11-12",
        "nav": 2.3501
      },
      {
        "date": "2026-11-13",
        "nav": 2.3103
      },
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
      }
    ],
    "952035": [
      {
        "date": "2026-11-03",
        "nav": 0.6818
      },
      {
        "date": "2026-11-04",
        "nav": 0.7149
      },
      {
        "date": "2026-11-05",
        "nav": 0.7389
      },
      {
        "date": "2026-11-06",
        "nav": 0.7255
      },
      {
        "date": "2026-11-09",
        "nav": 0.7239
      },
      {
        "date": "2026-11-10",
        "nav": 0.7391
      },
      {
        "date": "2026-11-11",
        "nav": 0.7412
      },
      {
        "date": "2026-11-12",
        "nav": 0.7225
      },
      {
        "date": "2026-11-13",
        "nav": 0.7118
      },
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
      }
    ],
    "952004": [
      {
        "date": "2026-11-03",
        "nav": 3.709
      },
      {
        "date": "2026-11-04",
        "nav": 3.9825
      },
      {
        "date": "2026-11-05",
        "nav": 4.0838
      },
      {
        "date": "2026-11-06",
        "nav": 3.994
      },
      {
        "date": "2026-11-09",
        "nav": 3.9995
      },
      {
        "date": "2026-11-10",
        "nav": 4.1157
      },
      {
        "date": "2026-11-11",
        "nav": 4.1316
      },
      {
        "date": "2026-11-12",
        "nav": 4.0131
      },
      {
        "date": "2026-11-13",
        "nav": 3.9531
      },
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
      }
    ],
    "881007": [
      {
        "date": "2026-11-03",
        "nav": 0.4629
      },
      {
        "date": "2026-11-04",
        "nav": 0.4613
      },
      {
        "date": "2026-11-05",
        "nav": 0.4616
      },
      {
        "date": "2026-11-06",
        "nav": 0.4562
      },
      {
        "date": "2026-11-09",
        "nav": 0.4544
      },
      {
        "date": "2026-11-10",
        "nav": 0.4533
      },
      {
        "date": "2026-11-11",
        "nav": 0.4534
      },
      {
        "date": "2026-11-12",
        "nav": 0.4538
      },
      {
        "date": "2026-11-13",
        "nav": 0.4521
      },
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
      }
    ],
    "880007": [
      {
        "date": "2026-11-03",
        "nav": 0.4721
      },
      {
        "date": "2026-11-04",
        "nav": 0.4705
      },
      {
        "date": "2026-11-05",
        "nav": 0.4708
      },
      {
        "date": "2026-11-06",
        "nav": 0.4653
      },
      {
        "date": "2026-11-09",
        "nav": 0.4635
      },
      {
        "date": "2026-11-10",
        "nav": 0.4623
      },
      {
        "date": "2026-11-11",
        "nav": 0.4624
      },
      {
        "date": "2026-11-12",
        "nav": 0.4628
      },
      {
        "date": "2026-11-13",
        "nav": 0.4612
      },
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
      }
    ],
    "770001": [
      {
        "date": "2026-11-03",
        "nav": 1.2571
      },
      {
        "date": "2026-11-04",
        "nav": 1.2588
      },
      {
        "date": "2026-11-05",
        "nav": 1.2571
      },
      {
        "date": "2026-11-06",
        "nav": 1.2567
      },
      {
        "date": "2026-11-09",
        "nav": 1.2579
      },
      {
        "date": "2026-11-10",
        "nav": 1.2567
      },
      {
        "date": "2026-11-11",
        "nav": 1.2546
      },
      {
        "date": "2026-11-12",
        "nav": 1.2529
      },
      {
        "date": "2026-11-13",
        "nav": 1.2565
      },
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
      }
    ],
    "762001": [
      {
        "date": "2026-11-03",
        "nav": 1.0781
      },
      {
        "date": "2026-11-04",
        "nav": 1.0804
      },
      {
        "date": "2026-11-05",
        "nav": 1.085
      },
      {
        "date": "2026-11-06",
        "nav": 1.0772
      },
      {
        "date": "2026-11-09",
        "nav": 1.0714
      },
      {
        "date": "2026-11-10",
        "nav": 1.067
      },
      {
        "date": "2026-11-11",
        "nav": 1.0613
      },
      {
        "date": "2026-11-12",
        "nav": 1.0575
      },
      {
        "date": "2026-11-13",
        "nav": 1.0549
      },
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
      }
    ],
    "750005": [
      {
        "date": "2026-11-03",
        "nav": 1.1519
      },
      {
        "date": "2026-11-04",
        "nav": 1.1672
      },
      {
        "date": "2026-11-05",
        "nav": 1.1734
      },
      {
        "date": "2026-11-06",
        "nav": 1.1638
      },
      {
        "date": "2026-11-09",
        "nav": 1.1703
      },
      {
        "date": "2026-11-10",
        "nav": 1.1659
      },
      {
        "date": "2026-11-11",
        "nav": 1.1643
      },
      {
        "date": "2026-11-12",
        "nav": 1.1668
      },
      {
        "date": "2026-11-13",
        "nav": 1.1657
      },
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
      }
    ],
    "750001": [
      {
        "date": "2026-11-03",
        "nav": 2.7382
      },
      {
        "date": "2026-11-04",
        "nav": 2.7884
      },
      {
        "date": "2026-11-05",
        "nav": 2.7493
      },
      {
        "date": "2026-11-06",
        "nav": 2.6925
      },
      {
        "date": "2026-11-09",
        "nav": 2.6945
      },
      {
        "date": "2026-11-10",
        "nav": 2.7026
      },
      {
        "date": "2026-11-11",
        "nav": 2.7754
      },
      {
        "date": "2026-11-12",
        "nav": 2.7489
      },
      {
        "date": "2026-11-13",
        "nav": 2.6928
      },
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
      }
    ],
    "740001": [
      {
        "date": "2026-11-03",
        "nav": 2.046
      },
      {
        "date": "2026-11-04",
        "nav": 2.205
      },
      {
        "date": "2026-11-05",
        "nav": 2.179
      },
      {
        "date": "2026-11-06",
        "nav": 2.084
      },
      {
        "date": "2026-11-09",
        "nav": 2.113
      },
      {
        "date": "2026-11-10",
        "nav": 2.149
      },
      {
        "date": "2026-11-11",
        "nav": 2.306
      },
      {
        "date": "2026-11-12",
        "nav": 2.31
      },
      {
        "date": "2026-11-13",
        "nav": 2.205
      },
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
      }
    ],
    "730002": [
      {
        "date": "2026-11-03",
        "nav": 1.5635
      },
      {
        "date": "2026-11-04",
        "nav": 1.5582
      },
      {
        "date": "2026-11-05",
        "nav": 1.5467
      },
      {
        "date": "2026-11-06",
        "nav": 1.564
      },
      {
        "date": "2026-11-09",
        "nav": 1.5692
      },
      {
        "date": "2026-11-10",
        "nav": 1.5695
      },
      {
        "date": "2026-11-11",
        "nav": 1.5605
      },
      {
        "date": "2026-11-12",
        "nav": 1.5589
      },
      {
        "date": "2026-11-13",
        "nav": 1.5747
      },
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
      }
    ],
    "730001": [
      {
        "date": "2026-11-03",
        "nav": 0.5313
      },
      {
        "date": "2026-11-04",
        "nav": 0.5613
      },
      {
        "date": "2026-11-05",
        "nav": 0.5694
      },
      {
        "date": "2026-11-06",
        "nav": 0.5544
      },
      {
        "date": "2026-11-09",
        "nav": 0.575
      },
      {
        "date": "2026-11-10",
        "nav": 0.5911
      },
      {
        "date": "2026-11-11",
        "nav": 0.591
      },
      {
        "date": "2026-11-12",
        "nav": 0.5708
      },
      {
        "date": "2026-11-13",
        "nav": 0.5514
      },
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
      }
    ],
    "720001": [
      {
        "date": "2026-11-03",
        "nav": 8.346
      },
      {
        "date": "2026-11-04",
        "nav": 9.135
      },
      {
        "date": "2026-11-05",
        "nav": 9.006
      },
      {
        "date": "2026-11-06",
        "nav": 8.55
      },
      {
        "date": "2026-11-09",
        "nav": 8.617
      },
      {
        "date": "2026-11-10",
        "nav": 8.83
      },
      {
        "date": "2026-11-11",
        "nav": 9.573
      },
      {
        "date": "2026-11-12",
        "nav": 9.455
      },
      {
        "date": "2026-11-13",
        "nav": 8.824
      },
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
      }
    ]
  },
  "fundPremium": [
    {
      "code": "671030",
      "name": "西部利得事件驱动股票A",
      "type": "股票型",
      "discount": -0.67,
      "nav": 4.0292,
      "price": 4.0292,
      "signal": "正常"
    },
    {
      "code": "580008",
      "name": "东吴新产业精选股票A",
      "type": "股票型",
      "discount": -0.68,
      "nav": 2.9793,
      "price": 2.9793,
      "signal": "正常"
    },
    {
      "code": "540010",
      "name": "汇丰晋信科技先锋股票",
      "type": "股票型",
      "discount": -1.33,
      "nav": 3.7633,
      "price": 3.7633,
      "signal": "正常"
    },
    {
      "code": "540009",
      "name": "汇丰晋信消费红利股票",
      "type": "股票型",
      "discount": 0.07,
      "nav": 0.7615,
      "price": 0.7615,
      "signal": "正常"
    },
    {
      "code": "540008",
      "name": "汇丰晋信低碳先锋股票A",
      "type": "股票型",
      "discount": -0.07,
      "nav": 1.8464,
      "price": 1.8464,
      "signal": "正常"
    },
    {
      "code": "540007",
      "name": "汇丰晋信中小盘股票",
      "type": "股票型",
      "discount": 0.02,
      "nav": 2.4522,
      "price": 2.4522,
      "signal": "正常"
    },
    {
      "code": "540006",
      "name": "汇丰晋信大盘股票A",
      "type": "股票型",
      "discount": -0.15,
      "nav": 5.3586,
      "price": 5.3586,
      "signal": "正常"
    },
    {
      "code": "519975",
      "name": "长信量化中小盘股票A",
      "type": "股票型",
      "discount": -0.34,
      "nav": 1.647,
      "price": 1.647,
      "signal": "正常"
    },
    {
      "code": "519965",
      "name": "长信量化多策略股票A",
      "type": "股票型",
      "discount": -0.36,
      "nav": 1.1462,
      "price": 1.1462,
      "signal": "正常"
    },
    {
      "code": "519935",
      "name": "长信创新驱动股票A",
      "type": "股票型",
      "discount": -0.4,
      "nav": 2.608,
      "price": 2.608,
      "signal": "正常"
    },
    {
      "code": "519714",
      "name": "交银消费新驱动股票A",
      "type": "股票型",
      "discount": -0.03,
      "nav": 1.161,
      "price": 1.161,
      "signal": "正常"
    },
    {
      "code": "519673",
      "name": "银河康乐股票A",
      "type": "股票型",
      "discount": -0.14,
      "nav": 2.099,
      "price": 2.099,
      "signal": "正常"
    },
    {
      "code": "519606",
      "name": "国泰金鑫股票A",
      "type": "股票型",
      "discount": -0.97,
      "nav": 1.4082,
      "price": 1.4082,
      "signal": "正常"
    },
    {
      "code": "519193",
      "name": "万家消费成长A",
      "type": "股票型",
      "discount": -0.02,
      "nav": 1.8765,
      "price": 1.8765,
      "signal": "正常"
    },
    {
      "code": "501219",
      "name": "华夏智胜先锋股票(LOF)A",
      "type": "股票型",
      "discount": -0.35,
      "nav": 1.423,
      "price": 1.423,
      "signal": "正常"
    },
    {
      "code": "501201",
      "name": "红土创新科技创新股票(LOF)A",
      "type": "股票型",
      "discount": -1.07,
      "nav": 1.5249,
      "price": 1.5249,
      "signal": "正常"
    },
    {
      "code": "450009",
      "name": "国富中小盘股票A",
      "type": "股票型",
      "discount": -0.13,
      "nav": 2.5886,
      "price": 2.5886,
      "signal": "正常"
    },
    {
      "code": "399011",
      "name": "中海医疗保健主题股票A",
      "type": "股票型",
      "discount": -0.31,
      "nav": 0.929,
      "price": 0.929,
      "signal": "正常"
    },
    {
      "code": "376510",
      "name": "摩根大盘蓝筹股票A",
      "type": "股票型",
      "discount": 0.02,
      "nav": 2.4086,
      "price": 2.4086,
      "signal": "正常"
    },
    {
      "code": "360001",
      "name": "光大量化股票A",
      "type": "股票型",
      "discount": -0.32,
      "nav": 1.2001,
      "price": 1.2001,
      "signal": "正常"
    }
  ],
  "fundRiskMetrics": [
    {
      "code": "671030",
      "name": "西部利得事件驱动股票A",
      "type": "股票型",
      "maxDrawdown": 19.96,
      "sharpe": -1.03,
      "calmar": -1.03
    },
    {
      "code": "580008",
      "name": "东吴新产业精选股票A",
      "type": "股票型",
      "maxDrawdown": 20.38,
      "sharpe": -2.17,
      "calmar": -2.17
    },
    {
      "code": "540010",
      "name": "汇丰晋信科技先锋股票",
      "type": "股票型",
      "maxDrawdown": 40.05,
      "sharpe": -1.12,
      "calmar": -1.12
    },
    {
      "code": "540009",
      "name": "汇丰晋信消费红利股票",
      "type": "股票型",
      "maxDrawdown": 2.0,
      "sharpe": 1.3,
      "calmar": 1.3
    },
    {
      "code": "540008",
      "name": "汇丰晋信低碳先锋股票A",
      "type": "股票型",
      "maxDrawdown": 2.13,
      "sharpe": -4.34,
      "calmar": -4.34
    },
    {
      "code": "540007",
      "name": "汇丰晋信中小盘股票",
      "type": "股票型",
      "maxDrawdown": 0.6,
      "sharpe": -4.19,
      "calmar": -4.19
    },
    {
      "code": "540006",
      "name": "汇丰晋信大盘股票A",
      "type": "股票型",
      "maxDrawdown": 4.41,
      "sharpe": -0.2,
      "calmar": -0.2
    },
    {
      "code": "519975",
      "name": "长信量化中小盘股票A",
      "type": "股票型",
      "maxDrawdown": 10.32,
      "sharpe": -1.56,
      "calmar": -1.56
    },
    {
      "code": "519965",
      "name": "长信量化多策略股票A",
      "type": "股票型",
      "maxDrawdown": 10.92,
      "sharpe": -1.49,
      "calmar": -1.49
    },
    {
      "code": "519935",
      "name": "长信创新驱动股票A",
      "type": "股票型",
      "maxDrawdown": 11.93,
      "sharpe": -1.96,
      "calmar": -1.96
    },
    {
      "code": "519714",
      "name": "交银消费新驱动股票A",
      "type": "股票型",
      "maxDrawdown": 0.92,
      "sharpe": 1.18,
      "calmar": 1.18
    },
    {
      "code": "519673",
      "name": "银河康乐股票A",
      "type": "股票型",
      "maxDrawdown": 4.26,
      "sharpe": -1.49,
      "calmar": -1.49
    },
    {
      "code": "519606",
      "name": "国泰金鑫股票A",
      "type": "股票型",
      "maxDrawdown": 28.96,
      "sharpe": -2.05,
      "calmar": -2.05
    },
    {
      "code": "519193",
      "name": "万家消费成长A",
      "type": "股票型",
      "maxDrawdown": 0.54,
      "sharpe": 1.02,
      "calmar": 1.02
    },
    {
      "code": "501219",
      "name": "华夏智胜先锋股票(LOF)A",
      "type": "股票型",
      "maxDrawdown": 10.56,
      "sharpe": -1.56,
      "calmar": -1.56
    },
    {
      "code": "501201",
      "name": "红土创新科技创新股票(LOF)A",
      "type": "股票型",
      "maxDrawdown": 32.19,
      "sharpe": -1.66,
      "calmar": -1.66
    },
    {
      "code": "450009",
      "name": "国富中小盘股票A",
      "type": "股票型",
      "maxDrawdown": 3.81,
      "sharpe": -0.28,
      "calmar": -0.28
    },
    {
      "code": "399011",
      "name": "中海医疗保健主题股票A",
      "type": "股票型",
      "maxDrawdown": 9.44,
      "sharpe": -0.13,
      "calmar": -0.13
    },
    {
      "code": "376510",
      "name": "摩根大盘蓝筹股票A",
      "type": "股票型",
      "maxDrawdown": 0.73,
      "sharpe": 0.61,
      "calmar": 0.61
    },
    {
      "code": "360001",
      "name": "光大量化股票A",
      "type": "股票型",
      "maxDrawdown": 9.45,
      "sharpe": -0.6,
      "calmar": -0.6
    }
  ],
  "news": [
    {
      "title": "工业和信息化部等四部门11月30日对外发布《生物制造产业发展“十五五”规划》。《规划》提出，到2030年，我国生物制造产值规模力争较“十四五”末翻一番，产业体系完整性、先进性进一步提升，成为重要生产方式。重点生产企业研发投入强度达5%，形成一批在全球率先产业化并实现10亿元产值的创新型产品。培育形成10个年营业收入超500亿元、20个年营业收入超百亿元的特色产业集聚区。新产品上市周期明显加快，制修订20项以上基础通用标准、100项以上产品标准，培育一批知名品牌。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "05:42",
      "impact": "neutral"
    },
    {
      "title": "今日关注1、据中国证监会，《违规转让证券案件行政处罚实施规则》自2026年12月1日起施行。证监会有关部门负责人表示，此举旨在全面完善减持规则体系，严厉打击各类违规减持。2、据央视新闻，《对外投资管理办法》(简称“新办法”)自2026年12月1日起施行，届时2017年出台的《企业境外投资管理办法》同步废止。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "07:09",
      "impact": "neutral"
    },
    {
      "title": "“资本市场事关经济发展大局”，这是11月27日刚刚召开的国常会对资本市场的定调。与过去国常会对资本市场的表述往往只有一两句话不同，这次国常会足足用285字、一整段来部署资本市场。相比之下，11月6日召开的上一次国常会，关于资本市场的表述为“完善资本市场稳市机制，增强股市内在稳定性，促进资本市场平稳健康发展”。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "07:00",
      "impact": "neutral"
    },
    {
      "title": "领完结婚证，再领消费券；泡一次温泉、给宠物做次体检，也能用政府补贴抵扣——今年以来，消费券正在告别“千券一面”的时代，覆盖面不断扩展。在上海虹口，张先生原本只想给卫生间加一根扶手，评估师上门后发现整套卫浴间的适老化改造都能用券抵扣，最终连带完成防滑地面和沐浴椅改造，省下700元。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "07:00",
      "impact": "neutral"
    },
    {
      "title": "罗俊（浙江财经大学经济学院院长、教授）邓燕飞（浙江财经大学经济学院校聘副教授）这两年，很多人心里都有类似的盘算：现在换工作，还是再等等；现在买房，还是再看看；店铺要不要扩，设备要不要换，孩子的补习班要不要续。这些考虑与预期有关，背后是对收入和就业的判断。这些判断加总起来，便反映为消费、投资和就业的实际表现。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "07:00",
      "impact": "neutral"
    },
    {
      "title": "罗志恒/文2027年是“十五五”规划向纵深推进的重要之年，“转型与分化”仍将是中国经济最鲜明的特征，“总量承压、结构分化”依然是中国经济形势的基本走势。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "06:50",
      "impact": "neutral"
    },
    {
      "title": "｜2026年12月1日星期二｜NO.111月份中国制造业采购经理指数为49.4%，生产指数升至扩张区间11月30日，国家统计局、中国物流与采购联合会发布11月份中国采购经理指数。11月份，制造业采购经理指数为49.4%，比上月上升0.1个百分点；非制造业商务活动指数为49.7%，与上月持平；综合PMI产出指数为50.0%，比上月上升0.3个百分点，升至临界点。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "06:38",
      "impact": "neutral"
    },
    {
      "title": "早上好！上观新闻『早读』来啦！今天是2026年12月1日星期二，农历十月廿三。§昨日今晨中企500强｜中国企业联合会、中国企业家协会发布“2026中国企业500强”。其中，营业收入超千亿元企业275家，较上年增长8家。2026中国企业500强实现营业收入110.48万亿元，较上年增长0.30%；资产总额505.63万亿元，增长9.72%。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "06:34",
      "impact": "neutral"
    },
    {
      "title": "今天（12月1日）起，一年一度的个人所得税专项附加扣除信息确认启动。12月1日至12月31日，纳税人可通过个人所得税App确认2027年度专项附加扣除信息。如何确认？哪些信息需要修改？扣除项目个人所得税专项附加扣除项目包括子女教育、继续教育、大病医疗、住房贷款利息、住房租金、赡养老人、3岁以下婴幼儿照护七项。纳税人可下载并登录个人所得税App进行修改、确认。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "06:04",
      "impact": "neutral"
    },
    {
      "title": "安全是发展的前提，发展是安全的保障。我国始终坚持守牢底线，积极稳妥化解重点领域风险。这一年，各地区各部门积极出台相关政策举措，推动高质量发展和高水平安全良性互动。今年以来，为更好促进房地产市场健康发展，各地区各部门打出一套兼顾共性与个性、当前与长远的组合拳。稳预期。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "06:04",
      "impact": "neutral"
    }
  ],
  "sentimentIndex": {
    "score": 60,
    "label": "乐观",
    "upDownRatio": "5,300/164",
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
