// 基金分析工作台 - 数据层
// 数据源: 腾讯行情 + 东方财富公开API
// 自动生成于 2026-12-02 07:48:34
// 交易日数据, 仅供参考
window.fundData = {
  "updateTime": "2026-12-02 07:48 · 收市",
  "marketStatus": "closed",
  "dataSource": "腾讯行情 + 东方财富",
  "tradingDate": "2026-12-02",
  "indices": [
    {
      "name": "上证指数",
      "code": "000001",
      "value": 3667.76,
      "change": 14.54,
      "changePct": "+0.40%",
      "high": 3682.58,
      "low": 3649.23,
      "volume": 478782352.0,
      "amount": 835437350000.0
    },
    {
      "name": "深证成指",
      "code": "399001",
      "value": 11062.43,
      "change": 60.97,
      "changePct": "+0.55%",
      "high": 11140.06,
      "low": 10946.99,
      "volume": 621285886.0,
      "amount": 982838230000.0
    },
    {
      "name": "创业板指",
      "code": "399006",
      "value": 2484.3,
      "change": 15.21,
      "changePct": "+0.62%",
      "high": 2513.28,
      "low": 2448.14,
      "volume": 195862199.0,
      "amount": 484652360000.0
    },
    {
      "name": "科创50",
      "code": "000688",
      "value": 1397.74,
      "change": 26.06,
      "changePct": "+1.90%",
      "high": 1414.9,
      "low": 1366.07,
      "volume": 10280497.0,
      "amount": 116803600000.0
    },
    {
      "name": "沪深300",
      "code": "000300",
      "value": 4076.09,
      "change": -6.18,
      "changePct": "-0.15%",
      "high": 4093.55,
      "low": 4053.87,
      "volume": 183203426.0,
      "amount": 482426180000.0
    },
    {
      "name": "中证500",
      "code": "000905",
      "value": 6572.84,
      "change": 76.48,
      "changePct": "+1.18%",
      "high": 6622.34,
      "low": 6499.88,
      "volume": 148596226.0,
      "amount": 335410060000.0
    }
  ],
  "marketKPIs": {
    "totalAmount": {
      "val": "3.24万亿",
      "label": "成交额",
      "rawAmount": 3237567780000.0,
      "change": ""
    },
    "upDown": {
      "val": "3,600/1,200",
      "label": "涨/跌家数",
      "rawUp": 3600,
      "rawDown": 1200,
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
    "totalInflow": 22.29,
    "totalOutflow": 0,
    "netFlow": 22.29,
    "netFlowTrend": [
      4.46,
      8.92,
      13.37,
      17.83,
      22.29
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
      "inflow": 7.78,
      "pct": 2.96
    },
    {
      "name": "半导体",
      "inflow": 3.94,
      "pct": 1.91
    },
    {
      "name": "白酒",
      "inflow": 2.33,
      "pct": 2.28
    },
    {
      "name": "5G",
      "inflow": 2.27,
      "pct": 2.17
    },
    {
      "name": "芯片",
      "inflow": 2.08,
      "pct": 1.97
    },
    {
      "name": "军工",
      "inflow": 1.22,
      "pct": 1.76
    },
    {
      "name": "传媒",
      "inflow": 0.97,
      "pct": 1.07
    },
    {
      "name": "云计算",
      "inflow": 0.62,
      "pct": 5.02
    },
    {
      "name": "人工智能",
      "inflow": 0.61,
      "pct": 2.78
    },
    {
      "name": "光伏",
      "inflow": 0.47,
      "pct": 0.9
    },
    {
      "name": "地产",
      "inflow": 0.31,
      "pct": 0.28
    },
    {
      "name": "电子",
      "inflow": 0.19,
      "pct": 1.52
    },
    {
      "name": "家电",
      "inflow": 0.17,
      "pct": 0.43
    },
    {
      "name": "游戏",
      "inflow": 0.16,
      "pct": 0.33
    },
    {
      "name": "食品",
      "inflow": 0.08,
      "pct": 0.96
    },
    {
      "name": "计算机",
      "inflow": 0.06,
      "pct": 3.44
    },
    {
      "name": "农业",
      "inflow": -0.12,
      "pct": -0.28
    },
    {
      "name": "医疗",
      "inflow": -0.66,
      "pct": -0.3
    },
    {
      "name": "创新药",
      "inflow": -1.38,
      "pct": -0.13
    },
    {
      "name": "银行",
      "inflow": -4.0,
      "pct": -0.33
    }
  ],
  "sectors": [
    {
      "name": "云计算",
      "code": "516510",
      "price": 1.464,
      "changePct": 5.02,
      "change": 0.07,
      "turnover": 2.08
    },
    {
      "name": "计算机",
      "code": "512720",
      "price": 1.022,
      "changePct": 3.44,
      "change": 0.034,
      "turnover": 0.2
    },
    {
      "name": "通信",
      "code": "515880",
      "price": 0.452,
      "changePct": 2.96,
      "change": 0.013,
      "turnover": 25.95
    },
    {
      "name": "人工智能",
      "code": "515980",
      "price": 0.814,
      "changePct": 2.78,
      "change": 0.022,
      "turnover": 2.05
    },
    {
      "name": "白酒",
      "code": "512690",
      "price": 0.449,
      "changePct": 2.28,
      "change": 0.01,
      "turnover": 7.77
    },
    {
      "name": "5G",
      "code": "515050",
      "price": 0.705,
      "changePct": 2.17,
      "change": 0.015,
      "turnover": 7.57
    },
    {
      "name": "芯片",
      "code": "159995",
      "price": 0.934,
      "changePct": 1.97,
      "change": 0.018,
      "turnover": 6.95
    },
    {
      "name": "半导体",
      "code": "512480",
      "price": 0.853,
      "changePct": 1.91,
      "change": 0.016,
      "turnover": 13.12
    },
    {
      "name": "军工",
      "code": "512660",
      "price": 0.985,
      "changePct": 1.76,
      "change": 0.017,
      "turnover": 4.07
    },
    {
      "name": "电子",
      "code": "515260",
      "price": 0.667,
      "changePct": 1.52,
      "change": 0.01,
      "turnover": 0.63
    },
    {
      "name": "传媒",
      "code": "512980",
      "price": 0.757,
      "changePct": 1.07,
      "change": 0.008,
      "turnover": 3.24
    },
    {
      "name": "食品",
      "code": "515710",
      "price": 0.525,
      "changePct": 0.96,
      "change": 0.005,
      "turnover": 0.28
    },
    {
      "name": "光伏",
      "code": "515790",
      "price": 0.67,
      "changePct": 0.9,
      "change": 0.006,
      "turnover": 1.58
    },
    {
      "name": "家电",
      "code": "159996",
      "price": 1.404,
      "changePct": 0.43,
      "change": 0.006,
      "turnover": 0.55
    },
    {
      "name": "游戏",
      "code": "516010",
      "price": 0.918,
      "changePct": 0.33,
      "change": 0.003,
      "turnover": 0.54
    },
    {
      "name": "地产",
      "code": "512200",
      "price": 1.067,
      "changePct": 0.28,
      "change": 0.003,
      "turnover": 1.02
    },
    {
      "name": "创新药",
      "code": "159992",
      "price": 0.793,
      "changePct": -0.13,
      "change": -0.001,
      "turnover": 4.61
    },
    {
      "name": "农业",
      "code": "159825",
      "price": 0.701,
      "changePct": -0.28,
      "change": -0.002,
      "turnover": 0.41
    },
    {
      "name": "医疗",
      "code": "512170",
      "price": 0.33,
      "changePct": -0.3,
      "change": -0.001,
      "turnover": 2.21
    },
    {
      "name": "银行",
      "code": "512800",
      "price": 0.903,
      "changePct": -0.33,
      "change": -0.003,
      "turnover": 13.32
    },
    {
      "name": "券商",
      "code": "512000",
      "price": 0.469,
      "changePct": -0.42,
      "change": -0.002,
      "turnover": 7.6
    },
    {
      "name": "新能源",
      "code": "516160",
      "price": 1.893,
      "changePct": -0.47,
      "change": -0.009,
      "turnover": 1.45
    },
    {
      "name": "钢铁",
      "code": "515210",
      "price": 1.012,
      "changePct": -0.59,
      "change": -0.006,
      "turnover": 0.39
    },
    {
      "name": "煤炭",
      "code": "515220",
      "price": 1.152,
      "changePct": -0.6,
      "change": -0.007,
      "turnover": 5.02
    },
    {
      "name": "有色",
      "code": "512400",
      "price": 1.333,
      "changePct": -0.74,
      "change": -0.01,
      "turnover": 3.47
    },
    {
      "name": "医药",
      "code": "512010",
      "price": 0.38,
      "changePct": -0.78,
      "change": -0.003,
      "turnover": 2.89
    },
    {
      "name": "基建",
      "code": "516950",
      "price": 0.936,
      "changePct": -0.85,
      "change": -0.008,
      "turnover": 0.04
    },
    {
      "name": "新能源车",
      "code": "515030",
      "price": 1.244,
      "changePct": -1.19,
      "change": -0.015,
      "turnover": 1.08
    }
  ],
  "etfFlow": [
    {
      "name": "科创50ETF",
      "code": "588000",
      "price": 1.477,
      "changePct": 1.79,
      "amount": 115.86,
      "netFlow": 28.97
    },
    {
      "name": "中证500ETF",
      "code": "510500",
      "price": 6.605,
      "changePct": 1.02,
      "amount": 33.94,
      "netFlow": 8.49
    },
    {
      "name": "半导体ETF",
      "code": "512480",
      "price": 0.853,
      "changePct": 1.91,
      "amount": 13.12,
      "netFlow": 3.28
    },
    {
      "name": "新能源ETF",
      "code": "516160",
      "price": 1.893,
      "changePct": -0.47,
      "amount": 1.45,
      "netFlow": -0.36
    },
    {
      "name": "医药ETF",
      "code": "512010",
      "price": 0.38,
      "changePct": -0.78,
      "amount": 2.89,
      "netFlow": -0.72
    },
    {
      "name": "券商ETF",
      "code": "512000",
      "price": 0.469,
      "changePct": -0.42,
      "amount": 7.6,
      "netFlow": -1.9
    },
    {
      "name": "沪深300ETF",
      "code": "159919",
      "price": 4.333,
      "changePct": -0.14,
      "amount": 8.37,
      "netFlow": -2.09
    },
    {
      "name": "上证50ETF",
      "code": "510050",
      "price": 2.909,
      "changePct": -0.14,
      "amount": 19.37,
      "netFlow": -4.84
    },
    {
      "name": "沪深300ETF",
      "code": "510310",
      "price": 4.034,
      "changePct": -0.17,
      "amount": 30.6,
      "netFlow": -7.65
    },
    {
      "name": "沪深300ETF",
      "code": "510300",
      "price": 4.151,
      "changePct": -0.19,
      "amount": 43.02,
      "netFlow": -10.76
    }
  ],
  "nationalTeamETF": [
    {
      "name": "华泰柏瑞沪深300ETF",
      "code": "510300",
      "price": 4.151,
      "changePct": -0.19,
      "amount": 43.02,
      "share": "--",
      "shareChange": "--",
      "status": "正常"
    },
    {
      "name": "华夏上证50ETF",
      "code": "510050",
      "price": 2.909,
      "changePct": -0.14,
      "amount": 19.37,
      "share": "--",
      "shareChange": "--",
      "status": "正常"
    },
    {
      "name": "南方中证500ETF",
      "code": "510500",
      "price": 6.605,
      "changePct": 1.02,
      "amount": 33.94,
      "share": "--",
      "shareChange": "--",
      "status": "正常"
    },
    {
      "name": "嘉实沪深300ETF",
      "code": "159919",
      "price": 4.333,
      "changePct": -0.14,
      "amount": 8.37,
      "share": "--",
      "shareChange": "--",
      "status": "正常"
    },
    {
      "name": "易方达沪深300ETF",
      "code": "510310",
      "price": 4.034,
      "changePct": -0.17,
      "amount": 30.6,
      "share": "--",
      "shareChange": "--",
      "status": "正常"
    }
  ],
  "sectorCrowding": [
    {
      "name": "云计算",
      "turnover": 2.08,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "计算机",
      "turnover": 0.2,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "通信",
      "turnover": 25.95,
      "percentile": 80,
      "level": "高",
      "status": "高拥挤"
    },
    {
      "name": "人工智能",
      "turnover": 2.05,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "白酒",
      "turnover": 7.77,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "5G",
      "turnover": 7.57,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "芯片",
      "turnover": 6.95,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "半导体",
      "turnover": 13.12,
      "percentile": 55,
      "level": "中",
      "status": "适中"
    },
    {
      "name": "军工",
      "turnover": 4.07,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "电子",
      "turnover": 0.63,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "传媒",
      "turnover": 3.24,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "食品",
      "turnover": 0.28,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "光伏",
      "turnover": 1.58,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "家电",
      "turnover": 0.55,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "游戏",
      "turnover": 0.54,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "地产",
      "turnover": 1.02,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "创新药",
      "turnover": 4.61,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "农业",
      "turnover": 0.41,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "医疗",
      "turnover": 2.21,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "银行",
      "turnover": 13.32,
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
      "nav": 3.986,
      "ret1w": -1.07,
      "ret1m": 10.23,
      "ret3m": 6.13,
      "ret6m": -11.8,
      "ret1y": -18.16,
      "ret2y": 2.52,
      "ret3y": 75.2
    },
    {
      "code": "580008",
      "name": "东吴新产业精选股票A",
      "type": "股票型",
      "nav": 2.8877,
      "ret1w": -3.07,
      "ret1m": 9.0,
      "ret3m": 1.65,
      "ret6m": -30.6,
      "ret1y": -41.31,
      "ret2y": -25.91,
      "ret3y": 6.62
    },
    {
      "code": "540010",
      "name": "汇丰晋信科技先锋股票",
      "type": "股票型",
      "nav": 3.6612,
      "ret1w": -2.71,
      "ret1m": 23.58,
      "ret3m": 9.47,
      "ret6m": -35.12,
      "ret1y": -34.04,
      "ret2y": 10.68,
      "ret3y": 88.64
    },
    {
      "code": "540009",
      "name": "汇丰晋信消费红利股票",
      "type": "股票型",
      "nav": 0.763,
      "ret1w": 0.2,
      "ret1m": -1.22,
      "ret3m": 4.14,
      "ret6m": 5.39,
      "ret1y": 7.5,
      "ret2y": -4.96,
      "ret3y": 2.5
    },
    {
      "code": "540008",
      "name": "汇丰晋信低碳先锋股票A",
      "type": "股票型",
      "nav": 1.8163,
      "ret1w": -1.63,
      "ret1m": 0.29,
      "ret3m": -4.71,
      "ret6m": -14.23,
      "ret1y": -28.79,
      "ret2y": -34.14,
      "ret3y": -28.94
    },
    {
      "code": "540007",
      "name": "汇丰晋信中小盘股票",
      "type": "股票型",
      "nav": 2.4343,
      "ret1w": -0.73,
      "ret1m": -0.61,
      "ret3m": -3.7,
      "ret6m": -11.1,
      "ret1y": -23.03,
      "ret2y": -29.86,
      "ret3y": -1.37
    },
    {
      "code": "540006",
      "name": "汇丰晋信大盘股票A",
      "type": "股票型",
      "nav": 5.3266,
      "ret1w": -0.6,
      "ret1m": 2.15,
      "ret3m": 1.22,
      "ret6m": -4.51,
      "ret1y": -3.12,
      "ret2y": 0.13,
      "ret3y": 31.1
    },
    {
      "code": "519975",
      "name": "长信量化中小盘股票A",
      "type": "股票型",
      "nav": 1.643,
      "ret1w": -0.24,
      "ret1m": 6.97,
      "ret3m": 2.56,
      "ret6m": -14.25,
      "ret1y": -18.58,
      "ret2y": -8.62,
      "ret3y": 23.53
    },
    {
      "code": "519965",
      "name": "长信量化多策略股票A",
      "type": "股票型",
      "nav": 1.1406,
      "ret1w": -0.49,
      "ret1m": 6.89,
      "ret3m": 4.18,
      "ret6m": -15.74,
      "ret1y": -18.28,
      "ret2y": -7.85,
      "ret3y": 10.16
    },
    {
      "code": "519935",
      "name": "长信创新驱动股票A",
      "type": "股票型",
      "nav": 2.56,
      "ret1w": -1.84,
      "ret1m": 5.57,
      "ret3m": 1.83,
      "ret6m": -25.75,
      "ret1y": -24.28,
      "ret2y": 18.41,
      "ret3y": 101.42
    },
    {
      "code": "519714",
      "name": "交银消费新驱动股票A",
      "type": "股票型",
      "nav": 1.159,
      "ret1w": -0.17,
      "ret1m": 0.78,
      "ret3m": 3.02,
      "ret6m": 2.75,
      "ret1y": 4.32,
      "ret2y": -8.52,
      "ret3y": -8.45
    },
    {
      "code": "519673",
      "name": "银河康乐股票A",
      "type": "股票型",
      "nav": 2.073,
      "ret1w": -1.24,
      "ret1m": 3.19,
      "ret3m": -6.24,
      "ret6m": -12.97,
      "ret1y": -13.66,
      "ret2y": -18.86,
      "ret3y": -4.78
    },
    {
      "code": "519606",
      "name": "国泰金鑫股票A",
      "type": "股票型",
      "nav": 1.3512,
      "ret1w": -4.05,
      "ret1m": 12.68,
      "ret3m": 25.06,
      "ret6m": -21.65,
      "ret1y": -50.82,
      "ret2y": -51.64,
      "ret3y": -28.76
    },
    {
      "code": "519193",
      "name": "万家消费成长A",
      "type": "股票型",
      "nav": 1.8788,
      "ret1w": 0.12,
      "ret1m": 0.52,
      "ret3m": -0.6,
      "ret6m": -4.05,
      "ret1y": 4.78,
      "ret2y": -2.51,
      "ret3y": -3.26
    },
    {
      "code": "501219",
      "name": "华夏智胜先锋股票(LOF)A",
      "type": "股票型",
      "nav": 1.4218,
      "ret1w": -0.08,
      "ret1m": 7.04,
      "ret3m": 3.73,
      "ret6m": -14.88,
      "ret1y": -18.46,
      "ret2y": -8.39,
      "ret3y": 20.79
    },
    {
      "code": "501201",
      "name": "红土创新科技创新股票(LOF)A",
      "type": "股票型",
      "nav": 1.4964,
      "ret1w": -1.87,
      "ret1m": 18.42,
      "ret3m": 2.72,
      "ret6m": -36.21,
      "ret1y": -42.56,
      "ret2y": 12.55,
      "ret3y": 44.8
    },
    {
      "code": "450009",
      "name": "国富中小盘股票A",
      "type": "股票型",
      "nav": 2.5908,
      "ret1w": 0.08,
      "ret1m": 3.02,
      "ret3m": 1.62,
      "ret6m": 0.7,
      "ret1y": -3.02,
      "ret2y": -4.48,
      "ret3y": 3.34
    },
    {
      "code": "399011",
      "name": "中海医疗保健主题股票A",
      "type": "股票型",
      "nav": 0.908,
      "ret1w": -2.26,
      "ret1m": 4.85,
      "ret3m": 2.02,
      "ret6m": -10.63,
      "ret1y": -1.41,
      "ret2y": -14.18,
      "ret3y": -17.83
    },
    {
      "code": "376510",
      "name": "摩根大盘蓝筹股票A",
      "type": "股票型",
      "nav": 2.4212,
      "ret1w": 0.52,
      "ret1m": 0.12,
      "ret3m": 1.3,
      "ret6m": 2.34,
      "ret1y": 3.15,
      "ret2y": 2.27,
      "ret3y": 11.76
    },
    {
      "code": "360001",
      "name": "光大量化股票A",
      "type": "股票型",
      "nav": 1.1901,
      "ret1w": -0.83,
      "ret1m": 5.47,
      "ret3m": 3.24,
      "ret6m": -11.28,
      "ret1y": -7.51,
      "ret2y": 0.86,
      "ret3y": 33.77
    },
    {
      "code": "970185",
      "name": "招商资管核心优势混合C",
      "type": "混合型",
      "nav": 0.9889,
      "ret1w": -0.92,
      "ret1m": 8.59,
      "ret3m": 4.13,
      "ret6m": -21.91,
      "ret1y": -27.02,
      "ret2y": -13.29,
      "ret3y": 7.08
    },
    {
      "code": "970184",
      "name": "招商资管核心优势混合A",
      "type": "混合型",
      "nav": 1.0529,
      "ret1w": -0.93,
      "ret1m": 8.58,
      "ret3m": 4.15,
      "ret6m": -21.83,
      "ret1y": -26.89,
      "ret2y": -12.96,
      "ret3y": 7.92
    },
    {
      "code": "970121",
      "name": "兴证资管金麒麟恒睿致远一年持有期混合C",
      "type": "混合型",
      "nav": 1.0281,
      "ret1w": -0.1,
      "ret1m": -0.14,
      "ret3m": -1.8,
      "ret6m": -5.67,
      "ret1y": -7.16,
      "ret2y": -5.1,
      "ret3y": 0.76
    },
    {
      "code": "970119",
      "name": "兴证资管金麒麟恒睿致远一年持有期混合A",
      "type": "混合型",
      "nav": 1.0042,
      "ret1w": -0.09,
      "ret1m": -0.12,
      "ret3m": -1.74,
      "ret6m": -5.52,
      "ret1y": -6.87,
      "ret2y": -4.52,
      "ret3y": 1.99
    },
    {
      "code": "970069",
      "name": "兴证资管金麒麟消费升级混合C",
      "type": "混合型",
      "nav": 0.69,
      "ret1w": -0.04,
      "ret1m": -1.02,
      "ret3m": 0.55,
      "ret6m": -4.02,
      "ret1y": -9.78,
      "ret2y": -15.6,
      "ret3y": -0.17
    },
    {
      "code": "970067",
      "name": "兴证资管金麒麟消费升级混合A",
      "type": "混合型",
      "nav": 0.7083,
      "ret1w": -0.06,
      "ret1m": -1.02,
      "ret3m": 0.6,
      "ret6m": -3.91,
      "ret1y": -9.56,
      "ret2y": -15.17,
      "ret3y": 0.83
    },
    {
      "code": "959991",
      "name": "兴证资管金麒麟领先优势一年持有期混合A",
      "type": "混合型",
      "nav": 2.07,
      "ret1w": -2.39,
      "ret1m": 8.51,
      "ret3m": 0.59,
      "ret6m": -26.3,
      "ret1y": -28.93,
      "ret2y": 7.85,
      "ret3y": 80.42
    },
    {
      "code": "952099",
      "name": "国泰海通君得鑫两年持有混合C",
      "type": "混合型",
      "nav": 2.2674,
      "ret1w": -1.58,
      "ret1m": 3.46,
      "ret3m": 3.69,
      "ret6m": -11.0,
      "ret1y": -11.99,
      "ret2y": 5.79,
      "ret3y": 45.27
    },
    {
      "code": "952035",
      "name": "国泰海通君得诚混合",
      "type": "混合型",
      "nav": 0.6901,
      "ret1w": -2.22,
      "ret1m": 2.24,
      "ret3m": 4.54,
      "ret6m": -8.22,
      "ret1y": -18.56,
      "ret2y": -15.09,
      "ret3y": -4.07
    },
    {
      "code": "952004",
      "name": "国泰海通君得明混合A",
      "type": "混合型",
      "nav": 3.868,
      "ret1w": -2.07,
      "ret1m": 3.01,
      "ret3m": 5.46,
      "ret6m": -9.32,
      "ret1y": -8.75,
      "ret2y": 25.67,
      "ret3y": 87.9
    },
    {
      "code": "881007",
      "name": "招商资管智远成长混合C",
      "type": "混合型",
      "nav": 0.4552,
      "ret1w": -1.47,
      "ret1m": 0.86,
      "ret3m": -2.04,
      "ret6m": -10.76,
      "ret1y": -13.23,
      "ret2y": 0.29,
      "ret3y": 23.63
    },
    {
      "code": "880007",
      "name": "招商资管智远成长混合A",
      "type": "混合型",
      "nav": 0.4644,
      "ret1w": -1.46,
      "ret1m": 0.89,
      "ret3m": -2.0,
      "ret6m": -10.68,
      "ret1y": -13.05,
      "ret2y": 0.69,
      "ret3y": 24.64
    },
    {
      "code": "770001",
      "name": "德邦优化A",
      "type": "混合型",
      "nav": 1.264,
      "ret1w": -0.35,
      "ret1m": 0.66,
      "ret3m": 0.24,
      "ret6m": -2.16,
      "ret1y": -1.79,
      "ret2y": -1.93,
      "ret3y": 0.56
    },
    {
      "code": "762001",
      "name": "国金国鑫发起A",
      "type": "混合型",
      "nav": 1.0471,
      "ret1w": -0.55,
      "ret1m": -0.26,
      "ret3m": -1.27,
      "ret6m": -7.87,
      "ret1y": -4.82,
      "ret2y": -10.56,
      "ret3y": -0.67
    },
    {
      "code": "750005",
      "name": "安信平稳增长混合发起A",
      "type": "混合型",
      "nav": 1.1723,
      "ret1w": -0.75,
      "ret1m": 0.9,
      "ret3m": 2.2,
      "ret6m": -16.81,
      "ret1y": -27.44,
      "ret2y": -22.1,
      "ret3y": -17.18
    },
    {
      "code": "750001",
      "name": "安信灵活配置混合A",
      "type": "混合型",
      "nav": 2.7982,
      "ret1w": -1.12,
      "ret1m": 5.92,
      "ret3m": 0.9,
      "ret6m": -8.41,
      "ret1y": -9.92,
      "ret2y": 0.32,
      "ret3y": 29.25
    },
    {
      "code": "740001",
      "name": "长安宏观策略混合A",
      "type": "混合型",
      "nav": 2.297,
      "ret1w": -2.71,
      "ret1m": 11.72,
      "ret3m": 5.27,
      "ret6m": -30.73,
      "ret1y": -40.03,
      "ret2y": 6.29,
      "ret3y": 78.48
    },
    {
      "code": "730002",
      "name": "方正富邦红利精选混合A",
      "type": "混合型",
      "nav": 1.5868,
      "ret1w": 0.66,
      "ret1m": -0.02,
      "ret3m": 1.04,
      "ret6m": 4.28,
      "ret1y": 6.36,
      "ret2y": 4.95,
      "ret3y": 6.15
    },
    {
      "code": "730001",
      "name": "方正富邦创新动力混合A",
      "type": "混合型",
      "nav": 0.5126,
      "ret1w": -3.72,
      "ret1m": 10.43,
      "ret3m": -5.94,
      "ret6m": -20.35,
      "ret1y": -27.75,
      "ret2y": -8.94,
      "ret3y": -17.11
    },
    {
      "code": "720001",
      "name": "财通价值动量混合A",
      "type": "混合型",
      "nav": 9.42,
      "ret1w": -2.05,
      "ret1m": 14.17,
      "ret3m": 3.86,
      "ret6m": -33.1,
      "ret1y": -33.08,
      "ret2y": 26.1,
      "ret3y": 123.59
    },
    {
      "code": "970205",
      "name": "兴证资管金麒麟兴享增利六个月持有期债券C",
      "type": "债券型",
      "nav": 1.0461,
      "ret1w": -0.1,
      "ret1m": 0.28,
      "ret3m": -0.47,
      "ret6m": -1.98,
      "ret1y": -2.79,
      "ret2y": -1.09,
      "ret3y": 1.66
    },
    {
      "code": "970204",
      "name": "兴证资管金麒麟兴享增利六个月持有期债券A",
      "type": "债券型",
      "nav": 1.094,
      "ret1w": -0.09,
      "ret1m": 0.28,
      "ret3m": -0.47,
      "ret6m": -1.94,
      "ret1y": -2.7,
      "ret2y": -0.88,
      "ret3y": 2.28
    },
    {
      "code": "970182",
      "name": "招商资管招朝鑫中短债债券C",
      "type": "债券型",
      "nav": 1.0671,
      "ret1w": 0.05,
      "ret1m": 0.01,
      "ret3m": 0.0,
      "ret6m": 0.28,
      "ret1y": 0.49,
      "ret2y": 1.45,
      "ret3y": 2.64
    },
    {
      "code": "970170",
      "name": "兴证资管金麒麟悦享添利30天滚动持有债券C",
      "type": "债券型",
      "nav": 1.1018,
      "ret1w": 0.04,
      "ret1m": -0.02,
      "ret3m": 0.01,
      "ret6m": 0.28,
      "ret1y": 0.52,
      "ret2y": 1.45,
      "ret3y": 3.66
    },
    {
      "code": "970168",
      "name": "兴证资管金麒麟悦享添利30天滚动持有债券A",
      "type": "债券型",
      "nav": 1.1118,
      "ret1w": 0.04,
      "ret1m": -0.02,
      "ret3m": 0.03,
      "ret6m": 0.33,
      "ret1y": 0.62,
      "ret2y": 1.65,
      "ret3y": 4.09
    },
    {
      "code": "970166",
      "name": "招商资管增益添彩一个月持有期中短债债券C",
      "type": "债券型",
      "nav": 1.0786,
      "ret1w": 0.04,
      "ret1m": 0.04,
      "ret3m": 0.07,
      "ret6m": 0.24,
      "ret1y": 0.5,
      "ret2y": 1.43,
      "ret3y": 2.64
    },
    {
      "code": "970165",
      "name": "招商资管增益添彩一个月持有期中短债债券A",
      "type": "债券型",
      "nav": 1.0938,
      "ret1w": 0.04,
      "ret1m": 0.04,
      "ret3m": 0.09,
      "ret6m": 0.31,
      "ret1y": 0.64,
      "ret2y": 1.74,
      "ret3y": 3.29
    },
    {
      "code": "952320",
      "name": "国泰海通君得盈债券C",
      "type": "债券型",
      "nav": 1.0053,
      "ret1w": -0.18,
      "ret1m": 1.79,
      "ret3m": 0.71,
      "ret6m": -6.08,
      "ret1y": -7.87,
      "ret2y": -0.78,
      "ret3y": 4.62
    },
    {
      "code": "952024",
      "name": "国泰海通君得盛债券A",
      "type": "债券型",
      "nav": 1.1545,
      "ret1w": -0.36,
      "ret1m": 2.28,
      "ret3m": 0.63,
      "ret6m": -5.76,
      "ret1y": -7.94,
      "ret2y": -3.75,
      "ret3y": -0.82
    },
    {
      "code": "952020",
      "name": "国泰海通君得盈债券A",
      "type": "债券型",
      "nav": 1.0126,
      "ret1w": -0.18,
      "ret1m": 1.8,
      "ret3m": 0.74,
      "ret6m": -5.99,
      "ret1y": -7.69,
      "ret2y": -0.39,
      "ret3y": 5.47
    },
    {
      "code": "952001",
      "name": "国泰海通君得利短债A",
      "type": "债券型",
      "nav": 1.0437,
      "ret1w": 0.01,
      "ret1m": -0.07,
      "ret3m": -0.09,
      "ret6m": 0.18,
      "ret1y": 0.48,
      "ret2y": 1.48,
      "ret3y": 3.3
    },
    {
      "code": "890011",
      "name": "长江聚利债券型A",
      "type": "债券型",
      "nav": 1.1013,
      "ret1w": -0.35,
      "ret1m": 1.68,
      "ret3m": 0.62,
      "ret6m": -5.69,
      "ret1y": -9.06,
      "ret2y": -6.71,
      "ret3y": -0.05
    },
    {
      "code": "890005",
      "name": "长江尊利债券A",
      "type": "债券型",
      "nav": 1.1997,
      "ret1w": 0.02,
      "ret1m": 0.06,
      "ret3m": -0.01,
      "ret6m": -1.54,
      "ret1y": -2.06,
      "ret2y": 0.79,
      "ret3y": 9.58
    },
    {
      "code": "881013",
      "name": "招商资管智远增利债券C",
      "type": "债券型",
      "nav": 1.1196,
      "ret1w": -0.07,
      "ret1m": 0.7,
      "ret3m": 0.5,
      "ret6m": -1.74,
      "ret1y": -2.26,
      "ret2y": 0.85,
      "ret3y": 7.03
    },
    {
      "code": "881012",
      "name": "招商资管智远增利债券A",
      "type": "债券型",
      "nav": 1.191,
      "ret1w": -0.07,
      "ret1m": 0.71,
      "ret3m": 0.54,
      "ret6m": -1.64,
      "ret1y": -2.06,
      "ret2y": 1.26,
      "ret3y": 7.92
    },
    {
      "code": "539002",
      "name": "建信新兴市场混合(QDII)A",
      "type": "QDII",
      "nav": 1.755,
      "ret1w": 5.98,
      "ret1m": 3.91,
      "ret3m": -16.03,
      "ret6m": -25.57,
      "ret1y": -32.63,
      "ret2y": 23.85,
      "ret3y": 80.56
    },
    {
      "code": "519696",
      "name": "交银环球精选混合(QDII)A",
      "type": "QDII",
      "nav": 2.8331,
      "ret1w": 0.74,
      "ret1m": 1.15,
      "ret3m": -3.25,
      "ret6m": -5.07,
      "ret1y": -4.03,
      "ret2y": 1.23,
      "ret3y": 23.02
    },
    {
      "code": "519601",
      "name": "海富通中国海外混合",
      "type": "QDII",
      "nav": 1.6003,
      "ret1w": 1.25,
      "ret1m": 1.43,
      "ret3m": -2.81,
      "ret6m": -15.26,
      "ret1y": -25.49,
      "ret2y": -10.59,
      "ret3y": 18.47
    },
    {
      "code": "501312",
      "name": "华宝海外科技股票(QDII-LOF)A",
      "type": "QDII",
      "nav": 2.0726,
      "ret1w": 2.47,
      "ret1m": 3.01,
      "ret3m": -9.36,
      "ret6m": -13.72,
      "ret1y": -13.61,
      "ret2y": 2.09,
      "ret3y": 24.88
    },
    {
      "code": "501300",
      "name": "海富通全球收益债券人民币",
      "type": "QDII",
      "nav": 0.9244,
      "ret1w": -0.06,
      "ret1m": -0.05,
      "ret3m": 0.06,
      "ret6m": -1.25,
      "ret1y": -2.11,
      "ret2y": -5.73,
      "ret3y": -3.41
    },
    {
      "code": "501226",
      "name": "长城全球新能源车股票发起式(QDII)A",
      "type": "QDII",
      "nav": 2.1486,
      "ret1w": 1.5,
      "ret1m": 0.65,
      "ret3m": -7.69,
      "ret6m": -18.03,
      "ret1y": -25.39,
      "ret2y": 11.07,
      "ret3y": 50.04
    },
    {
      "code": "486002",
      "name": "工银全球精选股票(QDII)",
      "type": "QDII",
      "nav": 4.258,
      "ret1w": 0.69,
      "ret1m": 1.55,
      "ret3m": -3.12,
      "ret6m": -7.74,
      "ret1y": -9.19,
      "ret2y": -4.34,
      "ret3y": 5.89
    },
    {
      "code": "460010",
      "name": "华泰柏瑞亚洲领导企业混合",
      "type": "QDII",
      "nav": 0.759,
      "ret1w": 4.98,
      "ret1m": 6.75,
      "ret3m": -2.57,
      "ret6m": -20.94,
      "ret1y": -23.41,
      "ret2y": -34.29,
      "ret3y": -16.41
    },
    {
      "code": "457001",
      "name": "国富亚洲机会股票(QDII)A",
      "type": "QDII",
      "nav": 2.1632,
      "ret1w": 4.99,
      "ret1m": 6.41,
      "ret3m": -12.27,
      "ret6m": -23.97,
      "ret1y": -32.63,
      "ret2y": 25.24,
      "ret3y": 91.11
    },
    {
      "code": "378546",
      "name": "摩根全球天然资源混合(QDII)A",
      "type": "QDII",
      "nav": 1.4069,
      "ret1w": 0.65,
      "ret1m": 3.88,
      "ret3m": -9.46,
      "ret6m": -13.5,
      "ret1y": -6.99,
      "ret2y": 9.11,
      "ret3y": 34.71
    },
    {
      "code": "378006",
      "name": "摩根全球新兴市场混合(QDII)A",
      "type": "QDII",
      "nav": 1.5211,
      "ret1w": 2.74,
      "ret1m": 5.3,
      "ret3m": -4.3,
      "ret6m": -12.09,
      "ret1y": -11.54,
      "ret2y": 7.63,
      "ret3y": 38.38
    },
    {
      "code": "377016",
      "name": "摩根亚太优势混合(QDII)A",
      "type": "QDII",
      "nav": 1.1496,
      "ret1w": 3.29,
      "ret1m": 6.51,
      "ret3m": -4.33,
      "ret6m": -13.61,
      "ret1y": -16.11,
      "ret2y": -0.98,
      "ret3y": 18.86
    },
    {
      "code": "320017",
      "name": "诺安全球收益不动产(QDII)A",
      "type": "QDII",
      "nav": 1.277,
      "ret1w": -0.7,
      "ret1m": 1.19,
      "ret3m": 0.79,
      "ret6m": -1.69,
      "ret1y": -2.44,
      "ret2y": 3.07,
      "ret3y": -10.92
    },
    {
      "code": "320013",
      "name": "诺安全球黄金(QDII-FOF)A",
      "type": "QDII",
      "nav": 1.735,
      "ret1w": -0.17,
      "ret1m": -0.63,
      "ret3m": -6.37,
      "ret6m": -18.28,
      "ret1y": -21.06,
      "ret2y": -18.2,
      "ret3y": 21.03
    },
    {
      "code": "270023",
      "name": "广发全球精选股票(QDII)人民币A",
      "type": "QDII",
      "nav": 5.1122,
      "ret1w": 2.08,
      "ret1m": 1.95,
      "ret3m": -7.34,
      "ret6m": -18.46,
      "ret1y": -25.17,
      "ret2y": 8.67,
      "ret3y": 32.32
    },
    {
      "code": "952303",
      "name": "国泰海通中债1-3年政金债C",
      "type": "指数型",
      "nav": 1.0134,
      "ret1w": 0.05,
      "ret1m": 0.03,
      "ret3m": 0.11,
      "ret6m": 0.56,
      "ret1y": 0.88,
      "ret2y": 2.44,
      "ret3y": 3.63
    },
    {
      "code": "952003",
      "name": "国泰海通中债1-3年政金债A",
      "type": "指数型",
      "nav": 1.0011,
      "ret1w": 0.06,
      "ret1m": 0.03,
      "ret3m": 0.11,
      "ret6m": 0.59,
      "ret1y": 0.9,
      "ret2y": 2.5,
      "ret3y": 3.8
    },
    {
      "code": "740101",
      "name": "长安沪深300非周期A",
      "type": "指数型",
      "nav": 1.226,
      "ret1w": -1.21,
      "ret1m": 3.63,
      "ret3m": 2.94,
      "ret6m": -13.66,
      "ret1y": -21.06,
      "ret2y": -13.42,
      "ret3y": 0.74
    },
    {
      "code": "700002",
      "name": "平安深证300指数增强",
      "type": "指数型",
      "nav": 2.267,
      "ret1w": -0.96,
      "ret1m": 5.59,
      "ret3m": 1.21,
      "ret6m": -20.32,
      "ret1y": -25.16,
      "ret2y": -14.29,
      "ret3y": 7.14
    },
    {
      "code": "690008",
      "name": "民生中证内地资源主题指数A",
      "type": "指数型",
      "nav": 1.394,
      "ret1w": 0.98,
      "ret1m": 5.71,
      "ret3m": -3.8,
      "ret6m": -19.1,
      "ret1y": -18.53,
      "ret2y": -8.64,
      "ret3y": 32.89
    },
    {
      "code": "673101",
      "name": "西部利得沪深300指数增强C",
      "type": "指数型",
      "nav": 1.8561,
      "ret1w": -0.67,
      "ret1m": 3.07,
      "ret3m": 1.29,
      "ret6m": -13.79,
      "ret1y": -14.95,
      "ret2y": -5.41,
      "ret3y": 10.15
    },
    {
      "code": "673100",
      "name": "西部利得沪深300指数增强A",
      "type": "指数型",
      "nav": 1.9111,
      "ret1w": -0.68,
      "ret1m": 3.08,
      "ret3m": 1.33,
      "ret6m": -13.71,
      "ret1y": -14.77,
      "ret2y": -5.02,
      "ret3y": 11.04
    },
    {
      "code": "660011",
      "name": "农银中证500指数A",
      "type": "指数型",
      "nav": 1.6921,
      "ret1w": -1.08,
      "ret1m": 6.01,
      "ret3m": 3.48,
      "ret6m": -16.5,
      "ret1y": -20.26,
      "ret2y": -7.45,
      "ret3y": 12.01
    },
    {
      "code": "660008",
      "name": "农银沪深300指数A",
      "type": "指数型",
      "nav": 1.6082,
      "ret1w": -0.75,
      "ret1m": 2.84,
      "ret3m": 2.29,
      "ret6m": -10.65,
      "ret1y": -14.17,
      "ret2y": -8.98,
      "ret3y": 6.93
    },
    {
      "code": "590007",
      "name": "中邮中证500指数增强A",
      "type": "指数型",
      "nav": 1.4353,
      "ret1w": -0.77,
      "ret1m": 5.11,
      "ret3m": 2.04,
      "ret6m": -10.14,
      "ret1y": -12.51,
      "ret2y": -2.39,
      "ret3y": 20.94
    },
    {
      "code": "585001",
      "name": "东吴中证新兴指数",
      "type": "指数型",
      "nav": 1.5408,
      "ret1w": -1.9,
      "ret1m": 6.7,
      "ret3m": 3.39,
      "ret6m": -21.64,
      "ret1y": -28.92,
      "ret2y": -13.36,
      "ret3y": 11.98
    },
    {
      "code": "540012",
      "name": "汇丰晋信恒生龙头指数A",
      "type": "指数型",
      "nav": 2.0224,
      "ret1w": -0.33,
      "ret1m": 1.27,
      "ret3m": 0.9,
      "ret6m": -7.42,
      "ret1y": -5.85,
      "ret2y": -7.94,
      "ret3y": 8.59
    },
    {
      "code": "539003",
      "name": "建信富时100指数(QDII)A人民币",
      "type": "指数型",
      "nav": 1.458,
      "ret1w": -0.18,
      "ret1m": 1.87,
      "ret3m": -2.06,
      "ret6m": -4.89,
      "ret1y": -0.73,
      "ret2y": 4.54,
      "ret3y": 25.87
    },
    {
      "code": "539001",
      "name": "建信纳斯达克100指数(QDII)A人民币",
      "type": "指数型",
      "nav": 3.158,
      "ret1w": 1.17,
      "ret1m": 0.96,
      "ret3m": -4.36,
      "ret6m": -8.3,
      "ret1y": -11.08,
      "ret2y": 0.44,
      "ret3y": 17.77
    },
    {
      "code": "530018",
      "name": "建信深证100指数增强",
      "type": "指数型",
      "nav": 2.2269,
      "ret1w": -1.34,
      "ret1m": 4.31,
      "ret3m": 0.88,
      "ret6m": -19.48,
      "ret1y": -26.61,
      "ret2y": -15.37,
      "ret3y": 6.08
    },
    {
      "code": "970195",
      "name": "兴证资管金麒麟3个月(FOF)C",
      "type": "XZZGJQL3GYFOFC",
      "nav": 0.9417,
      "ret1w": 5.86,
      "ret1m": 4.62,
      "ret3m": -3.63,
      "ret6m": -21.69,
      "ret1y": -26.84,
      "ret2y": -12.93,
      "ret3y": 7.91
    },
    {
      "code": "970194",
      "name": "兴证资管金麒麟3个月(FOF)A",
      "type": "XZZGJQL3GYFOFA",
      "nav": 0.9452,
      "ret1w": 5.86,
      "ret1m": 4.63,
      "ret3m": -3.6,
      "ret6m": -21.51,
      "ret1y": -26.65,
      "ret2y": -12.84,
      "ret3y": 7.6
    },
    {
      "code": "952313",
      "name": "国泰海通君得益三个月持有混合(FOF)C",
      "type": "GTHTJDYSGYCYHHFOFC",
      "nav": 1.225,
      "ret1w": 1.94,
      "ret1m": 4.1,
      "ret3m": 2.88,
      "ret6m": -13.62,
      "ret1y": -21.29,
      "ret2y": -10.26,
      "ret3y": 8.39
    },
    {
      "code": "952013",
      "name": "国泰海通君得益三个月持有混合(FOF)A",
      "type": "GTHTJDYSGYCYHHFOFA",
      "nav": 1.2543,
      "ret1w": 1.95,
      "ret1m": 4.11,
      "ret3m": 2.92,
      "ret6m": -13.53,
      "ret1y": -21.13,
      "ret2y": -9.9,
      "ret3y": 9.26
    },
    {
      "code": "890008",
      "name": "长江智选3个月持有混合(FOF)A",
      "type": "CJZX3GYCYHHFOFA",
      "nav": 1.7677,
      "ret1w": 7.86,
      "ret1m": 14.19,
      "ret3m": 4.91,
      "ret6m": -13.76,
      "ret1y": -23.21,
      "ret2y": -5.07,
      "ret3y": 24.03
    },
    {
      "code": "881011",
      "name": "招商资管睿丰三个月持有期债券C",
      "type": "ZSZGRFSGYCYQZQC",
      "nav": 1.1518,
      "ret1w": -0.03,
      "ret1m": 0.07,
      "ret3m": -0.27,
      "ret6m": -1.27,
      "ret1y": -1.53,
      "ret2y": 0.54,
      "ret3y": 4.3
    },
    {
      "code": "881010",
      "name": "招商资管睿丰三个月持有期债券A",
      "type": "ZSZGRFSGYCYQZQA",
      "nav": 1.1724,
      "ret1w": -0.03,
      "ret1m": 0.09,
      "ret3m": -0.24,
      "ret6m": -1.19,
      "ret1y": -1.37,
      "ret2y": 0.85,
      "ret3y": 4.95
    },
    {
      "code": "880002",
      "name": "招商资管招朝鑫中短债债券A",
      "type": "ZSZGZCXZDZZQA",
      "nav": 1.088,
      "ret1w": 0.05,
      "ret1m": 0.02,
      "ret3m": 0.04,
      "ret6m": 0.37,
      "ret1y": 0.65,
      "ret2y": 1.76,
      "ret3y": 3.24
    },
    {
      "code": "750003",
      "name": "安信目标收益债券C",
      "type": "AXMBSYZQC",
      "nav": 1.409,
      "ret1w": 0.08,
      "ret1m": -0.06,
      "ret3m": -0.12,
      "ret6m": -0.06,
      "ret1y": -0.08,
      "ret2y": 0.38,
      "ret3y": 3.92
    },
    {
      "code": "750002",
      "name": "安信目标收益债券A",
      "type": "AXMBSYZQA",
      "nav": 1.4627,
      "ret1w": 0.08,
      "ret1m": -0.05,
      "ret3m": -0.08,
      "ret6m": 0.04,
      "ret1y": 0.12,
      "ret2y": 0.79,
      "ret3y": 4.76
    },
    {
      "code": "720003",
      "name": "财通收益增强债券A",
      "type": "CTSYZQZQA",
      "nav": 1.8641,
      "ret1w": -0.87,
      "ret1m": 4.63,
      "ret3m": 0.77,
      "ret6m": -11.78,
      "ret1y": -8.56,
      "ret2y": 7.63,
      "ret3y": 30.63
    },
    {
      "code": "720002",
      "name": "财通可转债债券A",
      "type": "CTKZZZQA",
      "nav": 0.9856,
      "ret1w": -0.85,
      "ret1m": 5.43,
      "ret3m": -1.91,
      "ret6m": -21.23,
      "ret1y": -21.05,
      "ret2y": -13.91,
      "ret3y": 6.22
    }
  ],
  "fundHistories": {
    "671030": [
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
      },
      {
        "date": "2026-12-01",
        "nav": 3.986
      }
    ],
    "580008": [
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
      },
      {
        "date": "2026-12-01",
        "nav": 2.8877
      }
    ],
    "540010": [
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
      },
      {
        "date": "2026-12-01",
        "nav": 3.6612
      }
    ],
    "540009": [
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
      },
      {
        "date": "2026-12-01",
        "nav": 0.763
      }
    ],
    "540008": [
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
      },
      {
        "date": "2026-12-01",
        "nav": 1.8163
      }
    ],
    "540007": [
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
      },
      {
        "date": "2026-12-01",
        "nav": 2.4343
      }
    ],
    "540006": [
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
      },
      {
        "date": "2026-12-01",
        "nav": 5.3266
      }
    ],
    "519975": [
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
      },
      {
        "date": "2026-12-01",
        "nav": 1.643
      }
    ],
    "519965": [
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
      },
      {
        "date": "2026-12-01",
        "nav": 1.1406
      }
    ],
    "519935": [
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
      },
      {
        "date": "2026-12-01",
        "nav": 2.56
      }
    ],
    "519714": [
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
      },
      {
        "date": "2026-12-01",
        "nav": 1.159
      }
    ],
    "519673": [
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
      },
      {
        "date": "2026-12-01",
        "nav": 2.073
      }
    ],
    "519606": [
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
      },
      {
        "date": "2026-12-01",
        "nav": 1.3512
      }
    ],
    "519193": [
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
      },
      {
        "date": "2026-12-01",
        "nav": 1.8788
      }
    ],
    "501219": [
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
      },
      {
        "date": "2026-12-01",
        "nav": 1.4218
      }
    ],
    "501201": [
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
      },
      {
        "date": "2026-12-01",
        "nav": 1.4964
      }
    ],
    "450009": [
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
      },
      {
        "date": "2026-12-01",
        "nav": 2.5908
      }
    ],
    "399011": [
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
      },
      {
        "date": "2026-12-01",
        "nav": 0.908
      }
    ],
    "376510": [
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
      },
      {
        "date": "2026-12-01",
        "nav": 2.4212
      }
    ],
    "360001": [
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
      },
      {
        "date": "2026-12-01",
        "nav": 1.1901
      }
    ],
    "970185": [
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
      },
      {
        "date": "2026-12-01",
        "nav": 0.9889
      }
    ],
    "970184": [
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
      },
      {
        "date": "2026-12-01",
        "nav": 1.0529
      }
    ],
    "970121": [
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
      },
      {
        "date": "2026-12-01",
        "nav": 1.0281
      }
    ],
    "970119": [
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
      },
      {
        "date": "2026-12-01",
        "nav": 1.0042
      }
    ],
    "970069": [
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
      },
      {
        "date": "2026-12-01",
        "nav": 0.69
      }
    ],
    "970067": [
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
      },
      {
        "date": "2026-12-01",
        "nav": 0.7083
      }
    ],
    "959991": [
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
      },
      {
        "date": "2026-12-01",
        "nav": 2.07
      }
    ],
    "952099": [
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
      },
      {
        "date": "2026-12-01",
        "nav": 2.2674
      }
    ],
    "952035": [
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
      },
      {
        "date": "2026-12-01",
        "nav": 0.6901
      }
    ],
    "952004": [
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
      },
      {
        "date": "2026-12-01",
        "nav": 3.868
      }
    ],
    "881007": [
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
      },
      {
        "date": "2026-12-01",
        "nav": 0.4552
      }
    ],
    "880007": [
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
      },
      {
        "date": "2026-12-01",
        "nav": 0.4644
      }
    ],
    "770001": [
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
      },
      {
        "date": "2026-12-01",
        "nav": 1.264
      }
    ],
    "762001": [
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
      },
      {
        "date": "2026-12-01",
        "nav": 1.0471
      }
    ],
    "750005": [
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
      },
      {
        "date": "2026-12-01",
        "nav": 1.1723
      }
    ],
    "750001": [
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
      },
      {
        "date": "2026-12-01",
        "nav": 2.7982
      }
    ],
    "740001": [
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
      },
      {
        "date": "2026-12-01",
        "nav": 2.297
      }
    ],
    "730002": [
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
      },
      {
        "date": "2026-12-01",
        "nav": 1.5868
      }
    ],
    "730001": [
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
      },
      {
        "date": "2026-12-01",
        "nav": 0.5126
      }
    ],
    "720001": [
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
      },
      {
        "date": "2026-12-01",
        "nav": 9.42
      }
    ]
  },
  "fundPremium": [
    {
      "code": "671030",
      "name": "西部利得事件驱动股票A",
      "type": "股票型",
      "discount": -0.51,
      "nav": 3.986,
      "price": 3.986,
      "signal": "正常"
    },
    {
      "code": "580008",
      "name": "东吴新产业精选股票A",
      "type": "股票型",
      "discount": -0.45,
      "nav": 2.8877,
      "price": 2.8877,
      "signal": "正常"
    },
    {
      "code": "540010",
      "name": "汇丰晋信科技先锋股票",
      "type": "股票型",
      "discount": -1.18,
      "nav": 3.6612,
      "price": 3.6612,
      "signal": "正常"
    },
    {
      "code": "540009",
      "name": "汇丰晋信消费红利股票",
      "type": "股票型",
      "discount": 0.06,
      "nav": 0.763,
      "price": 0.763,
      "signal": "正常"
    },
    {
      "code": "540008",
      "name": "汇丰晋信低碳先锋股票A",
      "type": "股票型",
      "discount": -0.01,
      "nav": 1.8163,
      "price": 1.8163,
      "signal": "正常"
    },
    {
      "code": "540007",
      "name": "汇丰晋信中小盘股票",
      "type": "股票型",
      "discount": 0.03,
      "nav": 2.4343,
      "price": 2.4343,
      "signal": "正常"
    },
    {
      "code": "540006",
      "name": "汇丰晋信大盘股票A",
      "type": "股票型",
      "discount": -0.11,
      "nav": 5.3266,
      "price": 5.3266,
      "signal": "正常"
    },
    {
      "code": "519975",
      "name": "长信量化中小盘股票A",
      "type": "股票型",
      "discount": -0.35,
      "nav": 1.643,
      "price": 1.643,
      "signal": "正常"
    },
    {
      "code": "519965",
      "name": "长信量化多策略股票A",
      "type": "股票型",
      "discount": -0.34,
      "nav": 1.1406,
      "price": 1.1406,
      "signal": "正常"
    },
    {
      "code": "519935",
      "name": "长信创新驱动股票A",
      "type": "股票型",
      "discount": -0.28,
      "nav": 2.56,
      "price": 2.56,
      "signal": "正常"
    },
    {
      "code": "519714",
      "name": "交银消费新驱动股票A",
      "type": "股票型",
      "discount": -0.04,
      "nav": 1.159,
      "price": 1.159,
      "signal": "正常"
    },
    {
      "code": "519673",
      "name": "银河康乐股票A",
      "type": "股票型",
      "discount": -0.16,
      "nav": 2.073,
      "price": 2.073,
      "signal": "正常"
    },
    {
      "code": "519606",
      "name": "国泰金鑫股票A",
      "type": "股票型",
      "discount": -0.63,
      "nav": 1.3512,
      "price": 1.3512,
      "signal": "正常"
    },
    {
      "code": "519193",
      "name": "万家消费成长A",
      "type": "股票型",
      "discount": -0.03,
      "nav": 1.8788,
      "price": 1.8788,
      "signal": "正常"
    },
    {
      "code": "501219",
      "name": "华夏智胜先锋股票(LOF)A",
      "type": "股票型",
      "discount": -0.35,
      "nav": 1.4218,
      "price": 1.4218,
      "signal": "正常"
    },
    {
      "code": "501201",
      "name": "红土创新科技创新股票(LOF)A",
      "type": "股票型",
      "discount": -0.92,
      "nav": 1.4964,
      "price": 1.4964,
      "signal": "正常"
    },
    {
      "code": "450009",
      "name": "国富中小盘股票A",
      "type": "股票型",
      "discount": -0.15,
      "nav": 2.5908,
      "price": 2.5908,
      "signal": "正常"
    },
    {
      "code": "399011",
      "name": "中海医疗保健主题股票A",
      "type": "股票型",
      "discount": -0.24,
      "nav": 0.908,
      "price": 0.908,
      "signal": "正常"
    },
    {
      "code": "376510",
      "name": "摩根大盘蓝筹股票A",
      "type": "股票型",
      "discount": -0.01,
      "nav": 2.4212,
      "price": 2.4212,
      "signal": "正常"
    },
    {
      "code": "360001",
      "name": "光大量化股票A",
      "type": "股票型",
      "discount": -0.27,
      "nav": 1.1901,
      "price": 1.1901,
      "signal": "正常"
    }
  ],
  "fundRiskMetrics": [
    {
      "code": "671030",
      "name": "西部利得事件驱动股票A",
      "type": "股票型",
      "maxDrawdown": 15.35,
      "sharpe": -1.19,
      "calmar": -1.19
    },
    {
      "code": "580008",
      "name": "东吴新产业精选股票A",
      "type": "股票型",
      "maxDrawdown": 13.5,
      "sharpe": -2.95,
      "calmar": -2.95
    },
    {
      "code": "540010",
      "name": "汇丰晋信科技先锋股票",
      "type": "股票型",
      "maxDrawdown": 35.37,
      "sharpe": -1.19,
      "calmar": -1.19
    },
    {
      "code": "540009",
      "name": "汇丰晋信消费红利股票",
      "type": "股票型",
      "maxDrawdown": 1.83,
      "sharpe": 1.21,
      "calmar": 1.21
    },
    {
      "code": "540008",
      "name": "汇丰晋信低碳先锋股票A",
      "type": "股票型",
      "maxDrawdown": 0.43,
      "sharpe": -5.44,
      "calmar": -5.44
    },
    {
      "code": "540007",
      "name": "汇丰晋信中小盘股票",
      "type": "股票型",
      "maxDrawdown": 0.92,
      "sharpe": -4.11,
      "calmar": -4.11
    },
    {
      "code": "540006",
      "name": "汇丰晋信大盘股票A",
      "type": "股票型",
      "maxDrawdown": 3.22,
      "sharpe": -0.44,
      "calmar": -0.44
    },
    {
      "code": "519975",
      "name": "长信量化中小盘股票A",
      "type": "股票型",
      "maxDrawdown": 10.46,
      "sharpe": -1.55,
      "calmar": -1.55
    },
    {
      "code": "519965",
      "name": "长信量化多策略股票A",
      "type": "股票型",
      "maxDrawdown": 10.33,
      "sharpe": -1.54,
      "calmar": -1.54
    },
    {
      "code": "519935",
      "name": "长信创新驱动股票A",
      "type": "股票型",
      "maxDrawdown": 8.36,
      "sharpe": -2.3,
      "calmar": -2.3
    },
    {
      "code": "519714",
      "name": "交银消费新驱动股票A",
      "type": "股票型",
      "maxDrawdown": 1.17,
      "sharpe": 0.75,
      "calmar": 0.75
    },
    {
      "code": "519673",
      "name": "银河康乐股票A",
      "type": "股票型",
      "maxDrawdown": 4.79,
      "sharpe": -1.67,
      "calmar": -1.67
    },
    {
      "code": "519606",
      "name": "国泰金鑫股票A",
      "type": "股票型",
      "maxDrawdown": 19.02,
      "sharpe": -2.87,
      "calmar": -2.87
    },
    {
      "code": "519193",
      "name": "万家消费成长A",
      "type": "股票型",
      "maxDrawdown": 0.78,
      "sharpe": 0.87,
      "calmar": 0.87
    },
    {
      "code": "501219",
      "name": "华夏智胜先锋股票(LOF)A",
      "type": "股票型",
      "maxDrawdown": 10.56,
      "sharpe": -1.53,
      "calmar": -1.53
    },
    {
      "code": "501201",
      "name": "红土创新科技创新股票(LOF)A",
      "type": "股票型",
      "maxDrawdown": 27.63,
      "sharpe": -1.82,
      "calmar": -1.82
    },
    {
      "code": "450009",
      "name": "国富中小盘股票A",
      "type": "股票型",
      "maxDrawdown": 4.53,
      "sharpe": -0.38,
      "calmar": -0.38
    },
    {
      "code": "399011",
      "name": "中海医疗保健主题股票A",
      "type": "股票型",
      "maxDrawdown": 7.27,
      "sharpe": -0.14,
      "calmar": -0.14
    },
    {
      "code": "376510",
      "name": "摩根大盘蓝筹股票A",
      "type": "股票型",
      "maxDrawdown": 0.18,
      "sharpe": 0.62,
      "calmar": 0.62
    },
    {
      "code": "360001",
      "name": "光大量化股票A",
      "type": "股票型",
      "maxDrawdown": 8.21,
      "sharpe": -0.72,
      "calmar": -0.72
    }
  ],
  "news": [
    {
      "title": "经国务院批准，组建中国特种化工集团有限公司，由国务院国有资产监督管理委员会代表国务院履行出资人职责，列入国务院国有资产监督管理委员会履行出资人职责的企业名单。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "15:05",
      "impact": "neutral"
    },
    {
      "title": "12月2日，广东省人民政府发布关于印发《广东省卫生健康事业发展“十五五”规划》的通知。规划提出，在完善和落实生育支持政策方面，坚持生育友好的政策导向，完善激励机制，建设生育友好型社会。健全人口动态监测体系，加强出生人口性别比综合治理。落实计划生育奖励扶助、婚育休假和育儿补贴制度，推动依法延长婚假时长，按国家部署优化调整育儿补贴标准。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "15:35",
      "impact": "neutral"
    },
    {
      "title": "国务院国资委12月2日发布公告称，经国务院批准，组建中国特种化工集团有限公司，由国务院国有资产监督管理委员会代表国务院履行出资人职责，列入国务院国有资产监督管理委员会履行出资人职责的企业名单。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "15:33",
      "impact": "neutral"
    },
    {
      "title": "12月2日消息，工信部办公厅发布关于开展“智赋万企”人工智能赋能中小企业全国行活动的通知，其中提出，鼓励人工智能应用服务商、工业互联网平台和科研机构加快培育“小快轻准”数智化产品与解决方案，开发适配中小企业需求的人工智能垂域大模型、工业智能体及配套服务工具。分行业、分区域组织开展方案展示、案例演示、应用辅导等供需对接活动，破解企业“找不到、不敢用、不会用”难题。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "15:32",
      "impact": "neutral"
    },
    {
      "title": "央广网北京12月2日消息（记者万玉航）据国务院国资委公告，经国务院批准，组建中国特种化工集团有限公司，由国务院国有资产监督管理委员会代表国务院履行出资人职责，列入国务院国有资产监督管理委员会履行出资人职责的企业名单。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "15:27",
      "impact": "neutral"
    },
    {
      "title": "12月1日，第四次全国农业普查宣传月暨北京市第四次全国农业普查宣传月启动仪式在北京举办。国务院第四次全国农业普查领导小组副组长、国家统计局党组书记、局长康义在会上介绍，第四次全国农业普查现场登记将于2027年1月1日启动。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "15:23",
      "impact": "neutral"
    },
    {
      "title": "针对毕业生求职经验不足、风险防范意识不强等问题，人力资源社会保障部、教育部日前联合发文，部署加强高校毕业生求职安全教育。在教育引导方面，各高校将实施分层施教，非毕业班普及基础求职安全常识，毕业班聚焦毕业季高发骗局开展专门警示教育。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "15:11",
      "impact": "neutral"
    },
    {
      "title": "新华社北京12月2日电（记者戴小河）国务院国资委12月2日发布公告称，经国务院批准，组建中国特种化工集团有限公司，由国务院国有资产监督管理委员会代表国务院履行出资人职责，列入国务院国有资产监督管理委员会履行出资人职责的企业名单。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "15:11",
      "impact": "neutral"
    },
    {
      "title": "上证报中国证券网讯（记者仲茜）在近日举办的2026江苏科幻创作高质量发展研讨会上，《新质生产力视野下江苏省科幻产业发展报告（2026年）》（以下简称《报告》）正式发布。《报告》首次以数据形式盘点了江苏科幻产业七个板块“家底”，并提出“未来五年，以约200亿元科幻核心产业撬动2000亿元文旅消费”的产业发展愿景。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "15:01",
      "impact": "neutral"
    },
    {
      "title": "工信部：开展“智赋万企”人工智能赋能中小企业全国行活动",
      "tag": "快讯",
      "source": "东方财富",
      "time": "14:58",
      "impact": "neutral"
    }
  ],
  "sentimentIndex": {
    "score": 52,
    "label": "中性",
    "upDownRatio": "3,600/1,200",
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
