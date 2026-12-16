// 基金分析工作台 - 数据层
// 数据源: 腾讯行情 + 东方财富公开API
// 自动生成于 2026-12-16 19:51:55
// 交易日数据, 仅供参考
window.fundData = {
  "updateTime": "2026-12-16 19:51 · 收市",
  "marketStatus": "closed",
  "dataSource": "腾讯行情 + 东方财富",
  "tradingDate": "2026-12-16",
  "indices": [
    {
      "name": "上证指数",
      "code": "000001",
      "value": 3622.14,
      "change": -5.42,
      "changePct": "-0.15%",
      "high": 3638.81,
      "low": 3606.47,
      "volume": 413067795.0,
      "amount": 662028250000.0
    },
    {
      "name": "深证成指",
      "code": "399001",
      "value": 10806.19,
      "change": 34.32,
      "changePct": "+0.32%",
      "high": 10909.47,
      "low": 10680.82,
      "volume": 489886281.0,
      "amount": 739711420000.0
    },
    {
      "name": "创业板指",
      "code": "399006",
      "value": 2359.21,
      "change": 30.05,
      "changePct": "+1.29%",
      "high": 2391.05,
      "low": 2302.88,
      "volume": 137951440.0,
      "amount": 343384920000.0
    },
    {
      "name": "科创50",
      "code": "000688",
      "value": 1343.79,
      "change": -0.01,
      "changePct": "-0.00%",
      "high": 1373.23,
      "low": 1322.8,
      "volume": 11202453.0,
      "amount": 96957210000.0
    },
    {
      "name": "沪深300",
      "code": "000300",
      "value": 3995.2,
      "change": 3.87,
      "changePct": "+0.10%",
      "high": 4013.08,
      "low": 3965.31,
      "volume": 138013265.0,
      "amount": 404373330000.0
    },
    {
      "name": "中证500",
      "code": "000905",
      "value": 6562.12,
      "change": 5.37,
      "changePct": "+0.08%",
      "high": 6642.37,
      "low": 6515.95,
      "volume": 129452075.0,
      "amount": 247088350000.0
    }
  ],
  "marketKPIs": {
    "totalAmount": {
      "val": "2.49万亿",
      "label": "成交额",
      "rawAmount": 2493543480000.0,
      "change": ""
    },
    "upDown": {
      "val": "3,218/1,390",
      "label": "涨/跌家数",
      "rawUp": 3218,
      "rawDown": 1390,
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
    "totalInflow": 26.56,
    "totalOutflow": 0,
    "netFlow": 26.56,
    "netFlowTrend": [
      5.31,
      10.62,
      15.94,
      21.25,
      26.56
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
      "inflow": 15.01,
      "pct": 2.93
    },
    {
      "name": "半导体",
      "inflow": 3.13,
      "pct": 0.12
    },
    {
      "name": "5G",
      "inflow": 2.56,
      "pct": 3.18
    },
    {
      "name": "煤炭",
      "inflow": 1.68,
      "pct": 2.0
    },
    {
      "name": "芯片",
      "inflow": 1.43,
      "pct": 0.11
    },
    {
      "name": "医药",
      "inflow": 0.89,
      "pct": 0.26
    },
    {
      "name": "有色",
      "inflow": 0.76,
      "pct": 0.08
    },
    {
      "name": "光伏",
      "inflow": 0.44,
      "pct": 0.61
    },
    {
      "name": "人工智能",
      "inflow": 0.36,
      "pct": 1.55
    },
    {
      "name": "新能源车",
      "inflow": 0.3,
      "pct": 1.13
    },
    {
      "name": "云计算",
      "inflow": 0.22,
      "pct": 1.23
    },
    {
      "name": "新能源",
      "inflow": 0.2,
      "pct": 0.54
    },
    {
      "name": "电子",
      "inflow": 0.11,
      "pct": 0.81
    },
    {
      "name": "计算机",
      "inflow": 0.06,
      "pct": 0.1
    },
    {
      "name": "银行",
      "inflow": 0.0,
      "pct": 0.0
    },
    {
      "name": "医疗",
      "inflow": 0.0,
      "pct": 0.0
    },
    {
      "name": "传媒",
      "inflow": -0.63,
      "pct": -0.53
    },
    {
      "name": "军工",
      "inflow": -0.73,
      "pct": -0.21
    },
    {
      "name": "创新药",
      "inflow": -0.98,
      "pct": -0.13
    },
    {
      "name": "券商",
      "inflow": -1.21,
      "pct": -0.43
    }
  ],
  "sectors": [
    {
      "name": "5G",
      "code": "515050",
      "price": 0.648,
      "changePct": 3.18,
      "change": 0.02,
      "turnover": 8.53
    },
    {
      "name": "通信",
      "code": "515880",
      "price": 0.421,
      "changePct": 2.93,
      "change": 0.012,
      "turnover": 50.05
    },
    {
      "name": "煤炭",
      "code": "515220",
      "price": 1.224,
      "changePct": 2.0,
      "change": 0.024,
      "turnover": 5.59
    },
    {
      "name": "人工智能",
      "code": "515980",
      "price": 0.787,
      "changePct": 1.55,
      "change": 0.012,
      "turnover": 1.19
    },
    {
      "name": "云计算",
      "code": "516510",
      "price": 1.403,
      "changePct": 1.23,
      "change": 0.017,
      "turnover": 0.75
    },
    {
      "name": "新能源车",
      "code": "515030",
      "price": 1.253,
      "changePct": 1.13,
      "change": 0.014,
      "turnover": 1.01
    },
    {
      "name": "电子",
      "code": "515260",
      "price": 0.62,
      "changePct": 0.81,
      "change": 0.005,
      "turnover": 0.36
    },
    {
      "name": "光伏",
      "code": "515790",
      "price": 0.655,
      "changePct": 0.61,
      "change": 0.004,
      "turnover": 1.48
    },
    {
      "name": "新能源",
      "code": "516160",
      "price": 1.855,
      "changePct": 0.54,
      "change": 0.01,
      "turnover": 0.68
    },
    {
      "name": "医药",
      "code": "512010",
      "price": 0.386,
      "changePct": 0.26,
      "change": 0.001,
      "turnover": 2.95
    },
    {
      "name": "半导体",
      "code": "512480",
      "price": 0.809,
      "changePct": 0.12,
      "change": 0.001,
      "turnover": 10.44
    },
    {
      "name": "芯片",
      "code": "159995",
      "price": 0.878,
      "changePct": 0.11,
      "change": 0.001,
      "turnover": 4.76
    },
    {
      "name": "计算机",
      "code": "512720",
      "price": 0.986,
      "changePct": 0.1,
      "change": 0.001,
      "turnover": 0.2
    },
    {
      "name": "有色",
      "code": "512400",
      "price": 1.326,
      "changePct": 0.08,
      "change": 0.001,
      "turnover": 2.52
    },
    {
      "name": "银行",
      "code": "512800",
      "price": 0.892,
      "changePct": 0.0,
      "change": 0.0,
      "turnover": 6.59
    },
    {
      "name": "医疗",
      "code": "512170",
      "price": 0.335,
      "changePct": 0.0,
      "change": 0.0,
      "turnover": 2.58
    },
    {
      "name": "创新药",
      "code": "159992",
      "price": 0.788,
      "changePct": -0.13,
      "change": -0.001,
      "turnover": 3.28
    },
    {
      "name": "军工",
      "code": "512660",
      "price": 0.953,
      "changePct": -0.21,
      "change": -0.002,
      "turnover": 2.43
    },
    {
      "name": "券商",
      "code": "512000",
      "price": 0.46,
      "changePct": -0.43,
      "change": -0.002,
      "turnover": 4.02
    },
    {
      "name": "传媒",
      "code": "512980",
      "price": 0.748,
      "changePct": -0.53,
      "change": -0.004,
      "turnover": 2.09
    },
    {
      "name": "游戏",
      "code": "516010",
      "price": 0.909,
      "changePct": -0.66,
      "change": -0.006,
      "turnover": 0.59
    },
    {
      "name": "钢铁",
      "code": "515210",
      "price": 1.018,
      "changePct": -0.68,
      "change": -0.007,
      "turnover": 0.58
    },
    {
      "name": "基建",
      "code": "516950",
      "price": 0.959,
      "changePct": -0.83,
      "change": -0.008,
      "turnover": 0.04
    },
    {
      "name": "地产",
      "code": "512200",
      "price": 1.065,
      "changePct": -1.02,
      "change": -0.011,
      "turnover": 1.47
    },
    {
      "name": "家电",
      "code": "159996",
      "price": 1.426,
      "changePct": -1.04,
      "change": -0.015,
      "turnover": 0.43
    },
    {
      "name": "白酒",
      "code": "512690",
      "price": 0.469,
      "changePct": -1.47,
      "change": -0.007,
      "turnover": 6.89
    },
    {
      "name": "农业",
      "code": "159825",
      "price": 0.719,
      "changePct": -1.51,
      "change": -0.011,
      "turnover": 0.46
    },
    {
      "name": "食品",
      "code": "515710",
      "price": 0.548,
      "changePct": -1.62,
      "change": -0.009,
      "turnover": 0.29
    }
  ],
  "etfFlow": [
    {
      "name": "沪深300ETF",
      "code": "510300",
      "price": 4.071,
      "changePct": 0.15,
      "amount": 39.27,
      "netFlow": 9.82
    },
    {
      "name": "中证500ETF",
      "code": "510500",
      "price": 6.614,
      "changePct": 0.21,
      "amount": 35.0,
      "netFlow": 8.75
    },
    {
      "name": "半导体ETF",
      "code": "512480",
      "price": 0.809,
      "changePct": 0.12,
      "amount": 10.44,
      "netFlow": 2.61
    },
    {
      "name": "沪深300ETF",
      "code": "510310",
      "price": 3.958,
      "changePct": 0.18,
      "amount": 10.36,
      "netFlow": 2.59
    },
    {
      "name": "沪深300ETF",
      "code": "159919",
      "price": 4.25,
      "changePct": 0.19,
      "amount": 7.6,
      "netFlow": 1.9
    },
    {
      "name": "医药ETF",
      "code": "512010",
      "price": 0.386,
      "changePct": 0.26,
      "amount": 2.95,
      "netFlow": 0.74
    },
    {
      "name": "新能源ETF",
      "code": "516160",
      "price": 1.855,
      "changePct": 0.54,
      "amount": 0.68,
      "netFlow": 0.17
    },
    {
      "name": "券商ETF",
      "code": "512000",
      "price": 0.46,
      "changePct": -0.43,
      "amount": 4.02,
      "netFlow": -1.01
    },
    {
      "name": "上证50ETF",
      "code": "510050",
      "price": 2.846,
      "changePct": 0.0,
      "amount": 11.79,
      "netFlow": -2.95
    },
    {
      "name": "科创50ETF",
      "code": "588000",
      "price": 1.419,
      "changePct": -0.07,
      "amount": 83.87,
      "netFlow": -20.97
    }
  ],
  "nationalTeamETF": [
    {
      "name": "华泰柏瑞沪深300ETF",
      "code": "510300",
      "price": 4.071,
      "changePct": 0.15,
      "amount": 39.27,
      "share": "--",
      "shareChange": "--",
      "status": "正常"
    },
    {
      "name": "华夏上证50ETF",
      "code": "510050",
      "price": 2.846,
      "changePct": 0.0,
      "amount": 11.79,
      "share": "--",
      "shareChange": "--",
      "status": "正常"
    },
    {
      "name": "南方中证500ETF",
      "code": "510500",
      "price": 6.614,
      "changePct": 0.21,
      "amount": 35.0,
      "share": "--",
      "shareChange": "--",
      "status": "正常"
    },
    {
      "name": "嘉实沪深300ETF",
      "code": "159919",
      "price": 4.25,
      "changePct": 0.19,
      "amount": 7.6,
      "share": "--",
      "shareChange": "--",
      "status": "正常"
    },
    {
      "name": "易方达沪深300ETF",
      "code": "510310",
      "price": 3.958,
      "changePct": 0.18,
      "amount": 10.36,
      "share": "--",
      "shareChange": "--",
      "status": "正常"
    }
  ],
  "sectorCrowding": [
    {
      "name": "5G",
      "turnover": 8.53,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "通信",
      "turnover": 50.05,
      "percentile": 95,
      "level": "极高",
      "status": "极度过热"
    },
    {
      "name": "煤炭",
      "turnover": 5.59,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "人工智能",
      "turnover": 1.19,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "云计算",
      "turnover": 0.75,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "新能源车",
      "turnover": 1.01,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "电子",
      "turnover": 0.36,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "光伏",
      "turnover": 1.48,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "新能源",
      "turnover": 0.68,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "医药",
      "turnover": 2.95,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "半导体",
      "turnover": 10.44,
      "percentile": 55,
      "level": "中",
      "status": "适中"
    },
    {
      "name": "芯片",
      "turnover": 4.76,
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
      "name": "有色",
      "turnover": 2.52,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "银行",
      "turnover": 6.59,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "医疗",
      "turnover": 2.58,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "创新药",
      "turnover": 3.28,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "军工",
      "turnover": 2.43,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "券商",
      "turnover": 4.02,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "传媒",
      "turnover": 2.09,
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
      "nav": 4.0795,
      "ret1w": 1.62,
      "ret1m": 2.71,
      "ret3m": 8.34,
      "ret6m": -11.11,
      "ret1y": -18.89,
      "ret2y": 9.74,
      "ret3y": 72.26
    },
    {
      "code": "580008",
      "name": "东吴新产业精选股票A",
      "type": "股票型",
      "nav": 2.7236,
      "ret1w": 1.49,
      "ret1m": 1.1,
      "ret3m": 4.85,
      "ret6m": -34.55,
      "ret1y": -45.3,
      "ret2y": -28.13,
      "ret3y": 1.55
    },
    {
      "code": "540010",
      "name": "汇丰晋信科技先锋股票",
      "type": "股票型",
      "nav": 3.5287,
      "ret1w": 3.87,
      "ret1m": 5.61,
      "ret3m": 18.74,
      "ret6m": -40.88,
      "ret1y": -46.82,
      "ret2y": 2.52,
      "ret3y": 80.65
    },
    {
      "code": "540009",
      "name": "汇丰晋信消费红利股票",
      "type": "股票型",
      "nav": 0.805,
      "ret1w": -1.53,
      "ret1m": 1.44,
      "ret3m": 3.59,
      "ret6m": 16.46,
      "ret1y": 20.87,
      "ret2y": 2.01,
      "ret3y": 4.34
    },
    {
      "code": "540008",
      "name": "汇丰晋信低碳先锋股票A",
      "type": "股票型",
      "nav": 1.8406,
      "ret1w": 1.23,
      "ret1m": 4.51,
      "ret3m": -3.07,
      "ret6m": -5.88,
      "ret1y": -26.2,
      "ret2y": -29.59,
      "ret3y": -23.27
    },
    {
      "code": "540007",
      "name": "汇丰晋信中小盘股票",
      "type": "股票型",
      "nav": 2.4959,
      "ret1w": -1.25,
      "ret1m": 2.29,
      "ret3m": -3.36,
      "ret6m": -6.95,
      "ret1y": -16.13,
      "ret2y": -27.77,
      "ret3y": 0.1
    },
    {
      "code": "540006",
      "name": "汇丰晋信大盘股票A",
      "type": "股票型",
      "nav": 5.2921,
      "ret1w": -0.02,
      "ret1m": 2.17,
      "ret3m": 0.59,
      "ret6m": -1.15,
      "ret1y": -0.3,
      "ret2y": 0.49,
      "ret3y": 28.15
    },
    {
      "code": "519975",
      "name": "长信量化中小盘股票A",
      "type": "股票型",
      "nav": 1.66,
      "ret1w": 0.0,
      "ret1m": 3.04,
      "ret3m": 4.21,
      "ret6m": -13.23,
      "ret1y": -22.14,
      "ret2y": -6.0,
      "ret3y": 21.97
    },
    {
      "code": "519965",
      "name": "长信量化多策略股票A",
      "type": "股票型",
      "nav": 1.1155,
      "ret1w": 0.11,
      "ret1m": 0.98,
      "ret3m": 3.94,
      "ret6m": -15.99,
      "ret1y": -22.03,
      "ret2y": -9.44,
      "ret3y": 6.4
    },
    {
      "code": "519935",
      "name": "长信创新驱动股票A",
      "type": "股票型",
      "nav": 2.496,
      "ret1w": 0.44,
      "ret1m": 1.75,
      "ret3m": 1.38,
      "ret6m": -26.8,
      "ret1y": -32.56,
      "ret2y": 10.79,
      "ret3y": 105.09
    },
    {
      "code": "519714",
      "name": "交银消费新驱动股票A",
      "type": "股票型",
      "nav": 1.218,
      "ret1w": -1.22,
      "ret1m": 0.83,
      "ret3m": 3.92,
      "ret6m": 12.36,
      "ret1y": 17.91,
      "ret2y": 0.08,
      "ret3y": -6.09
    },
    {
      "code": "519673",
      "name": "银河康乐股票A",
      "type": "股票型",
      "nav": 2.106,
      "ret1w": -0.52,
      "ret1m": 1.4,
      "ret3m": -4.4,
      "ret6m": -8.75,
      "ret1y": -5.22,
      "ret2y": -12.18,
      "ret3y": -5.31
    },
    {
      "code": "519606",
      "name": "国泰金鑫股票A",
      "type": "股票型",
      "nav": 1.3623,
      "ret1w": 0.03,
      "ret1m": 0.64,
      "ret3m": 17.82,
      "ret6m": -21.8,
      "ret1y": -50.23,
      "ret2y": -53.29,
      "ret3y": -29.84
    },
    {
      "code": "519193",
      "name": "万家消费成长A",
      "type": "股票型",
      "nav": 1.9313,
      "ret1w": -0.92,
      "ret1m": 0.36,
      "ret3m": 1.1,
      "ret6m": 2.33,
      "ret1y": 5.92,
      "ret2y": -0.58,
      "ret3y": 0.08
    },
    {
      "code": "501219",
      "name": "华夏智胜先锋股票(LOF)A",
      "type": "股票型",
      "nav": 1.418,
      "ret1w": -0.16,
      "ret1m": 1.48,
      "ret3m": 3.75,
      "ret6m": -14.53,
      "ret1y": -21.16,
      "ret2y": -6.59,
      "ret3y": 16.44
    },
    {
      "code": "501201",
      "name": "红土创新科技创新股票(LOF)A",
      "type": "股票型",
      "nav": 1.4359,
      "ret1w": 0.77,
      "ret1m": 1.22,
      "ret3m": 10.07,
      "ret6m": -40.01,
      "ret1y": -53.59,
      "ret2y": -0.21,
      "ret3y": 42.39
    },
    {
      "code": "450009",
      "name": "国富中小盘股票A",
      "type": "股票型",
      "nav": 2.6452,
      "ret1w": -0.06,
      "ret1m": 1.28,
      "ret3m": 2.94,
      "ret6m": 4.81,
      "ret1y": 3.17,
      "ret2y": 0.81,
      "ret3y": 7.47
    },
    {
      "code": "399011",
      "name": "中海医疗保健主题股票A",
      "type": "股票型",
      "nav": 0.902,
      "ret1w": 1.23,
      "ret1m": -0.55,
      "ret3m": 0.78,
      "ret6m": -9.62,
      "ret1y": 5.74,
      "ret2y": -9.07,
      "ret3y": -15.54
    },
    {
      "code": "376510",
      "name": "摩根大盘蓝筹股票A",
      "type": "股票型",
      "nav": 2.5029,
      "ret1w": -0.99,
      "ret1m": 0.8,
      "ret3m": 2.86,
      "ret6m": 9.92,
      "ret1y": 10.73,
      "ret2y": 6.41,
      "ret3y": 15.54
    },
    {
      "code": "360001",
      "name": "光大量化股票A",
      "type": "股票型",
      "nav": 1.1891,
      "ret1w": 0.12,
      "ret1m": 0.98,
      "ret3m": 2.01,
      "ret6m": -10.26,
      "ret1y": -8.64,
      "ret2y": 2.73,
      "ret3y": 29.25
    },
    {
      "code": "970185",
      "name": "招商资管核心优势混合C",
      "type": "混合型",
      "nav": 0.981,
      "ret1w": 0.28,
      "ret1m": 0.75,
      "ret3m": 6.31,
      "ret6m": -21.63,
      "ret1y": -30.64,
      "ret2y": -13.76,
      "ret3y": 6.01
    },
    {
      "code": "970184",
      "name": "招商资管核心优势混合A",
      "type": "混合型",
      "nav": 1.0448,
      "ret1w": 0.28,
      "ret1m": 0.76,
      "ret3m": 6.35,
      "ret6m": -21.55,
      "ret1y": -30.49,
      "ret2y": -13.42,
      "ret3y": 6.86
    },
    {
      "code": "970121",
      "name": "兴证资管金麒麟恒睿致远一年持有期混合C",
      "type": "混合型",
      "nav": 1.0257,
      "ret1w": -0.31,
      "ret1m": -0.05,
      "ret3m": -0.97,
      "ret6m": -4.9,
      "ret1y": -7.89,
      "ret2y": -4.67,
      "ret3y": -0.5
    },
    {
      "code": "970119",
      "name": "兴证资管金麒麟恒睿致远一年持有期混合A",
      "type": "混合型",
      "nav": 1.0021,
      "ret1w": -0.3,
      "ret1m": -0.03,
      "ret3m": -0.91,
      "ret6m": -4.76,
      "ret1y": -7.6,
      "ret2y": -4.09,
      "ret3y": 0.7
    },
    {
      "code": "970069",
      "name": "兴证资管金麒麟消费升级混合C",
      "type": "混合型",
      "nav": 0.7113,
      "ret1w": -1.45,
      "ret1m": 0.85,
      "ret3m": 0.35,
      "ret6m": 1.69,
      "ret1y": -2.05,
      "ret2y": -10.3,
      "ret3y": 1.07
    },
    {
      "code": "970067",
      "name": "兴证资管金麒麟消费升级混合A",
      "type": "混合型",
      "nav": 0.7303,
      "ret1w": -1.47,
      "ret1m": 0.86,
      "ret3m": 0.4,
      "ret6m": 1.8,
      "ret1y": -1.82,
      "ret2y": -9.86,
      "ret3y": 2.07
    },
    {
      "code": "959991",
      "name": "兴证资管金麒麟领先优势一年持有期混合A",
      "type": "混合型",
      "nav": 1.9835,
      "ret1w": 1.33,
      "ret1m": 1.86,
      "ret3m": 5.09,
      "ret6m": -31.36,
      "ret1y": -40.58,
      "ret2y": 2.7,
      "ret3y": 73.72
    },
    {
      "code": "952099",
      "name": "国泰海通君得鑫两年持有混合C",
      "type": "混合型",
      "nav": 2.2678,
      "ret1w": 0.37,
      "ret1m": 1.22,
      "ret3m": 0.23,
      "ret6m": -6.59,
      "ret1y": -12.12,
      "ret2y": 7.03,
      "ret3y": 45.94
    },
    {
      "code": "952035",
      "name": "国泰海通君得诚混合",
      "type": "混合型",
      "nav": 0.6917,
      "ret1w": 0.35,
      "ret1m": 2.32,
      "ret3m": -1.44,
      "ret6m": -1.98,
      "ret1y": -15.91,
      "ret2y": -14.88,
      "ret3y": -2.97
    },
    {
      "code": "952004",
      "name": "国泰海通君得明混合A",
      "type": "混合型",
      "nav": 3.8432,
      "ret1w": 1.1,
      "ret1m": 1.47,
      "ret3m": 0.11,
      "ret6m": -4.87,
      "ret1y": -14.37,
      "ret2y": 26.29,
      "ret3y": 84.73
    },
    {
      "code": "881007",
      "name": "招商资管智远成长混合C",
      "type": "混合型",
      "nav": 0.4433,
      "ret1w": -0.52,
      "ret1m": -1.77,
      "ret3m": -1.2,
      "ret6m": -12.51,
      "ret1y": -23.77,
      "ret2y": -1.88,
      "ret3y": 20.3
    },
    {
      "code": "880007",
      "name": "招商资管智远成长混合A",
      "type": "混合型",
      "nav": 0.4523,
      "ret1w": -0.51,
      "ret1m": -1.78,
      "ret3m": -1.18,
      "ret6m": -12.43,
      "ret1y": -23.61,
      "ret2y": -1.5,
      "ret3y": 21.26
    },
    {
      "code": "770001",
      "name": "德邦优化A",
      "type": "混合型",
      "nav": 1.2611,
      "ret1w": -0.12,
      "ret1m": 0.12,
      "ret3m": -0.02,
      "ret6m": -0.89,
      "ret1y": -0.6,
      "ret2y": -2.07,
      "ret3y": -0.82
    },
    {
      "code": "762001",
      "name": "国金国鑫发起A",
      "type": "混合型",
      "nav": 1.0774,
      "ret1w": -0.89,
      "ret1m": 0.67,
      "ret3m": 1.86,
      "ret6m": -2.54,
      "ret1y": -1.55,
      "ret2y": -7.17,
      "ret3y": 3.18
    },
    {
      "code": "750005",
      "name": "安信平稳增长混合A",
      "type": "混合型",
      "nav": 1.17,
      "ret1w": 0.12,
      "ret1m": 1.48,
      "ret3m": 0.17,
      "ret6m": -14.77,
      "ret1y": -28.31,
      "ret2y": -21.75,
      "ret3y": -18.19
    },
    {
      "code": "750001",
      "name": "安信灵活配置混合A",
      "type": "混合型",
      "nav": 2.7282,
      "ret1w": 0.81,
      "ret1m": 1.87,
      "ret3m": 3.81,
      "ret6m": -8.5,
      "ret1y": -10.46,
      "ret2y": -2.78,
      "ret3y": 25.74
    },
    {
      "code": "740001",
      "name": "长安宏观策略混合A",
      "type": "混合型",
      "nav": 2.208,
      "ret1w": 1.47,
      "ret1m": 1.19,
      "ret3m": 7.13,
      "ret6m": -34.79,
      "ret1y": -51.01,
      "ret2y": -2.08,
      "ret3y": 80.39
    },
    {
      "code": "730002",
      "name": "方正富邦红利精选混合A",
      "type": "混合型",
      "nav": 1.6003,
      "ret1w": -0.49,
      "ret1m": 0.84,
      "ret3m": -0.11,
      "ret6m": 6.33,
      "ret1y": 9.74,
      "ret2y": 9.82,
      "ret3y": 8.51
    },
    {
      "code": "730001",
      "name": "方正富邦创新动力混合A",
      "type": "混合型",
      "nav": 0.5069,
      "ret1w": 0.52,
      "ret1m": 0.76,
      "ret3m": -0.02,
      "ret6m": -17.01,
      "ret1y": -37.8,
      "ret2y": -7.18,
      "ret3y": -17.51
    },
    {
      "code": "720001",
      "name": "财通价值动量混合A",
      "type": "混合型",
      "nav": 8.817,
      "ret1w": 2.0,
      "ret1m": 2.79,
      "ret3m": 9.34,
      "ret6m": -41.89,
      "ret1y": -51.01,
      "ret2y": 12.88,
      "ret3y": 100.02
    },
    {
      "code": "970205",
      "name": "兴证资管金麒麟兴享增利六个月持有期债券C",
      "type": "债券型",
      "nav": 1.0421,
      "ret1w": 0.01,
      "ret1m": -0.05,
      "ret3m": -0.12,
      "ret6m": -2.22,
      "ret1y": -3.69,
      "ret2y": -1.31,
      "ret3y": 0.88
    },
    {
      "code": "970204",
      "name": "兴证资管金麒麟兴享增利六个月持有期债券A",
      "type": "债券型",
      "nav": 1.09,
      "ret1w": 0.01,
      "ret1m": -0.04,
      "ret3m": -0.09,
      "ret6m": -2.19,
      "ret1y": -3.6,
      "ret2y": -1.1,
      "ret3y": 1.5
    },
    {
      "code": "970182",
      "name": "招商资管招朝鑫中短债债券C",
      "type": "债券型",
      "nav": 1.0687,
      "ret1w": -0.01,
      "ret1m": 0.04,
      "ret3m": 0.25,
      "ret6m": 0.35,
      "ret1y": 0.69,
      "ret2y": 1.58,
      "ret3y": 2.41
    },
    {
      "code": "970170",
      "name": "兴证资管金麒麟悦享添利30天滚动持有债券C",
      "type": "债券型",
      "nav": 1.1028,
      "ret1w": -0.02,
      "ret1m": 0.01,
      "ret3m": 0.15,
      "ret6m": 0.31,
      "ret1y": 0.64,
      "ret2y": 1.51,
      "ret3y": 3.56
    },
    {
      "code": "970168",
      "name": "兴证资管金麒麟悦享添利30天滚动持有债券A",
      "type": "债券型",
      "nav": 1.1129,
      "ret1w": -0.02,
      "ret1m": 0.02,
      "ret3m": 0.17,
      "ret6m": 0.36,
      "ret1y": 0.74,
      "ret2y": 1.72,
      "ret3y": 3.99
    },
    {
      "code": "970166",
      "name": "招商资管增益添彩一个月持有期中短债债券C",
      "type": "债券型",
      "nav": 1.0807,
      "ret1w": -0.01,
      "ret1m": 0.09,
      "ret3m": 0.3,
      "ret6m": 0.4,
      "ret1y": 0.75,
      "ret2y": 1.61,
      "ret3y": 2.19
    },
    {
      "code": "970165",
      "name": "招商资管增益添彩一个月持有期中短债债券A",
      "type": "债券型",
      "nav": 1.0961,
      "ret1w": -0.01,
      "ret1m": 0.09,
      "ret3m": 0.32,
      "ret6m": 0.47,
      "ret1y": 0.89,
      "ret2y": 1.92,
      "ret3y": 2.83
    },
    {
      "code": "952320",
      "name": "国泰海通君得盈债券C",
      "type": "债券型",
      "nav": 1.0017,
      "ret1w": 0.0,
      "ret1m": 0.23,
      "ret3m": 0.91,
      "ret6m": -5.69,
      "ret1y": -8.69,
      "ret2y": -0.27,
      "ret3y": 2.99
    },
    {
      "code": "952024",
      "name": "国泰海通君得盛债券A",
      "type": "债券型",
      "nav": 1.1522,
      "ret1w": -0.01,
      "ret1m": 0.41,
      "ret3m": 0.77,
      "ret6m": -5.4,
      "ret1y": -8.82,
      "ret2y": -3.62,
      "ret3y": -2.57
    },
    {
      "code": "952020",
      "name": "国泰海通君得盈债券A",
      "type": "债券型",
      "nav": 1.0091,
      "ret1w": -0.01,
      "ret1m": 0.23,
      "ret3m": 0.94,
      "ret6m": -5.6,
      "ret1y": -8.51,
      "ret2y": 0.12,
      "ret3y": 3.82
    },
    {
      "code": "952001",
      "name": "国泰海通君得利短债A",
      "type": "债券型",
      "nav": 1.0448,
      "ret1w": -0.02,
      "ret1m": 0.02,
      "ret3m": 0.1,
      "ret6m": 0.19,
      "ret1y": 0.58,
      "ret2y": 1.56,
      "ret3y": 3.14
    },
    {
      "code": "890011",
      "name": "长江聚利债券型A",
      "type": "债券型",
      "nav": 1.0961,
      "ret1w": -0.15,
      "ret1m": 0.07,
      "ret3m": 1.17,
      "ret6m": -6.52,
      "ret1y": -9.06,
      "ret2y": -6.85,
      "ret3y": -1.17
    },
    {
      "code": "890005",
      "name": "长江尊利债券A",
      "type": "债券型",
      "nav": 1.2019,
      "ret1w": -0.05,
      "ret1m": 0.1,
      "ret3m": -0.02,
      "ret6m": -0.55,
      "ret1y": -2.05,
      "ret2y": 1.12,
      "ret3y": 8.94
    },
    {
      "code": "881013",
      "name": "招商资管智远增利债券C",
      "type": "债券型",
      "nav": 1.1207,
      "ret1w": 0.02,
      "ret1m": 0.25,
      "ret3m": 0.69,
      "ret6m": -1.41,
      "ret1y": -3.36,
      "ret2y": 1.05,
      "ret3y": 6.38
    },
    {
      "code": "881012",
      "name": "招商资管智远增利债券A",
      "type": "债券型",
      "nav": 1.1924,
      "ret1w": 0.03,
      "ret1m": 0.26,
      "ret3m": 0.73,
      "ret6m": -1.3,
      "ret1y": -3.17,
      "ret2y": 1.45,
      "ret3y": 7.27
    },
    {
      "code": "539002",
      "name": "建信新兴市场混合(QDII)A",
      "type": "QDII",
      "nav": 1.644,
      "ret1w": -1.67,
      "ret1m": -3.58,
      "ret3m": -12.04,
      "ret6m": -27.89,
      "ret1y": -40.63,
      "ret2y": 19.13,
      "ret3y": 57.77
    },
    {
      "code": "519696",
      "name": "交银环球精选混合(QDII)A",
      "type": "QDII",
      "nav": 2.709,
      "ret1w": -0.95,
      "ret1m": -3.5,
      "ret3m": -6.96,
      "ret6m": -8.28,
      "ret1y": -8.37,
      "ret2y": -2.65,
      "ret3y": 15.14
    },
    {
      "code": "519601",
      "name": "海富通中国海外混合",
      "type": "QDII",
      "nav": 1.6004,
      "ret1w": -0.31,
      "ret1m": 0.89,
      "ret3m": -2.24,
      "ret6m": -10.5,
      "ret1y": -24.2,
      "ret2y": -10.74,
      "ret3y": 13.72
    },
    {
      "code": "501312",
      "name": "华宝海外科技股票(QDII-LOF)A",
      "type": "QDII",
      "nav": 1.9888,
      "ret1w": -0.56,
      "ret1m": -2.93,
      "ret3m": -7.24,
      "ret6m": -15.53,
      "ret1y": -17.34,
      "ret2y": -1.28,
      "ret3y": 16.75
    },
    {
      "code": "501300",
      "name": "海富通全球收益债券人民币",
      "type": "QDII",
      "nav": 0.9292,
      "ret1w": 0.03,
      "ret1m": 0.77,
      "ret3m": 1.33,
      "ret6m": 0.43,
      "ret1y": -1.47,
      "ret2y": -4.57,
      "ret3y": -2.29
    },
    {
      "code": "501226",
      "name": "长城全球新能源车股票发起式(QDII)A",
      "type": "QDII",
      "nav": 2.0172,
      "ret1w": -0.88,
      "ret1m": -3.64,
      "ret3m": -11.09,
      "ret6m": -20.88,
      "ret1y": -32.31,
      "ret2y": 5.46,
      "ret3y": 31.34
    },
    {
      "code": "486002",
      "name": "工银全球精选股票(QDII)",
      "type": "QDII",
      "nav": 4.046,
      "ret1w": -1.27,
      "ret1m": -4.53,
      "ret3m": -8.32,
      "ret6m": -10.51,
      "ret1y": -13.55,
      "ret2y": -8.59,
      "ret3y": 0.15
    },
    {
      "code": "460010",
      "name": "华泰柏瑞亚洲领导企业混合",
      "type": "QDII",
      "nav": 0.748,
      "ret1w": -1.84,
      "ret1m": -1.84,
      "ret3m": -2.98,
      "ret6m": -18.34,
      "ret1y": -18.96,
      "ret2y": -30.55,
      "ret3y": -19.14
    },
    {
      "code": "457001",
      "name": "国富亚洲机会股票(QDII)A",
      "type": "QDII",
      "nav": 2.0356,
      "ret1w": -1.55,
      "ret1m": -4.78,
      "ret3m": -12.32,
      "ret6m": -26.31,
      "ret1y": -35.67,
      "ret2y": 17.47,
      "ret3y": 70.96
    },
    {
      "code": "378546",
      "name": "摩根全球天然资源混合(QDII)A",
      "type": "QDII",
      "nav": 1.3335,
      "ret1w": -1.4,
      "ret1m": -7.33,
      "ret3m": -10.5,
      "ret6m": -17.3,
      "ret1y": -10.43,
      "ret2y": 2.08,
      "ret3y": 33.24
    },
    {
      "code": "378006",
      "name": "摩根全球新兴市场混合(QDII)A",
      "type": "QDII",
      "nav": 1.4234,
      "ret1w": -1.96,
      "ret1m": -4.78,
      "ret3m": -8.73,
      "ret6m": -17.33,
      "ret1y": -18.71,
      "ret2y": 0.04,
      "ret3y": 26.01
    },
    {
      "code": "377016",
      "name": "摩根亚太优势混合(QDII)A",
      "type": "QDII",
      "nav": 1.0829,
      "ret1w": -1.98,
      "ret1m": -5.23,
      "ret3m": -8.42,
      "ret6m": -15.77,
      "ret1y": -21.15,
      "ret2y": -6.34,
      "ret3y": 10.12
    },
    {
      "code": "320017",
      "name": "诺安全球收益不动产(QDII)A",
      "type": "QDII",
      "nav": 1.276,
      "ret1w": 0.0,
      "ret1m": -0.7,
      "ret3m": -1.85,
      "ret6m": 0.79,
      "ret1y": -3.92,
      "ret2y": 4.33,
      "ret3y": -8.0
    },
    {
      "code": "320013",
      "name": "诺安全球黄金(QDII-FOF)A",
      "type": "QDII",
      "nav": 1.764,
      "ret1w": 0.97,
      "ret1m": -1.73,
      "ret3m": -4.6,
      "ret6m": -13.95,
      "ret1y": -15.6,
      "ret2y": -18.22,
      "ret3y": 23.56
    },
    {
      "code": "270023",
      "name": "广发全球精选股票(QDII)人民币A",
      "type": "QDII",
      "nav": 4.9197,
      "ret1w": -0.38,
      "ret1m": -2.25,
      "ret3m": -7.79,
      "ret6m": -19.46,
      "ret1y": -30.39,
      "ret2y": 7.46,
      "ret3y": 21.56
    },
    {
      "code": "952303",
      "name": "国泰海通中债1-3年政金债C",
      "type": "指数型",
      "nav": 1.0166,
      "ret1w": -0.03,
      "ret1m": 0.22,
      "ret3m": 0.51,
      "ret6m": 0.8,
      "ret1y": 1.3,
      "ret2y": 2.88,
      "ret3y": 3.32
    },
    {
      "code": "952003",
      "name": "国泰海通中债1-3年政金债A",
      "type": "指数型",
      "nav": 1.0042,
      "ret1w": -0.04,
      "ret1m": 0.21,
      "ret3m": 0.5,
      "ret6m": 0.82,
      "ret1y": 1.3,
      "ret2y": 2.93,
      "ret3y": 3.47
    },
    {
      "code": "740101",
      "name": "长安沪深300非周期A",
      "type": "指数型",
      "nav": 1.201,
      "ret1w": 0.17,
      "ret1m": 0.5,
      "ret3m": 1.35,
      "ret6m": -13.1,
      "ret1y": -22.77,
      "ret2y": -13.29,
      "ret3y": -0.5
    },
    {
      "code": "700002",
      "name": "平安深证300指数增强",
      "type": "指数型",
      "nav": 2.221,
      "ret1w": 0.36,
      "ret1m": 1.37,
      "ret3m": 1.46,
      "ret6m": -19.44,
      "ret1y": -28.08,
      "ret2y": -14.61,
      "ret3y": 5.56
    },
    {
      "code": "690008",
      "name": "民生中证内地资源主题指数A",
      "type": "指数型",
      "nav": 1.3846,
      "ret1w": 0.41,
      "ret1m": -0.31,
      "ret3m": -0.15,
      "ret6m": -16.52,
      "ret1y": -20.93,
      "ret2y": -7.35,
      "ret3y": 30.75
    },
    {
      "code": "673101",
      "name": "西部利得沪深300指数C",
      "type": "指数型",
      "nav": 1.8217,
      "ret1w": 0.05,
      "ret1m": -0.15,
      "ret3m": 0.75,
      "ret6m": -13.52,
      "ret1y": -17.94,
      "ret2y": -5.41,
      "ret3y": 7.25
    },
    {
      "code": "673100",
      "name": "西部利得沪深300指数A",
      "type": "指数型",
      "nav": 1.876,
      "ret1w": 0.05,
      "ret1m": -0.14,
      "ret3m": 0.78,
      "ret6m": -13.43,
      "ret1y": -17.78,
      "ret2y": -5.02,
      "ret3y": 8.11
    },
    {
      "code": "660011",
      "name": "农银中证500指数A",
      "type": "指数型",
      "nav": 1.7104,
      "ret1w": 0.09,
      "ret1m": 1.34,
      "ret3m": 4.11,
      "ret6m": -13.79,
      "ret1y": -21.69,
      "ret2y": -5.29,
      "ret3y": 12.19
    },
    {
      "code": "660008",
      "name": "农银沪深300指数A",
      "type": "指数型",
      "nav": 1.575,
      "ret1w": 0.1,
      "ret1m": -0.06,
      "ret3m": 0.32,
      "ret6m": -10.15,
      "ret1y": -16.61,
      "ret2y": -9.35,
      "ret3y": 4.87
    },
    {
      "code": "590007",
      "name": "中邮中证500指数增强A",
      "type": "指数型",
      "nav": 1.4556,
      "ret1w": -0.03,
      "ret1m": 1.17,
      "ret3m": 2.99,
      "ret6m": -6.73,
      "ret1y": -11.21,
      "ret2y": -0.16,
      "ret3y": 21.26
    },
    {
      "code": "585001",
      "name": "东吴中证新兴指数",
      "type": "指数型",
      "nav": 1.4748,
      "ret1w": 0.7,
      "ret1m": 0.5,
      "ret3m": 2.08,
      "ret6m": -23.36,
      "ret1y": -34.19,
      "ret2y": -15.18,
      "ret3y": 8.99
    },
    {
      "code": "540012",
      "name": "汇丰晋信恒生龙头指数A",
      "type": "指数型",
      "nav": 1.9847,
      "ret1w": 0.09,
      "ret1m": 0.09,
      "ret3m": -0.66,
      "ret6m": -5.4,
      "ret1y": -5.08,
      "ret2y": -8.55,
      "ret3y": 5.51
    },
    {
      "code": "539003",
      "name": "建信富时100指数(QDII)A人民币",
      "type": "指数型",
      "nav": 1.4241,
      "ret1w": -1.77,
      "ret1m": -3.84,
      "ret3m": -4.98,
      "ret6m": -5.25,
      "ret1y": -2.96,
      "ret2y": 1.19,
      "ret3y": 22.7
    },
    {
      "code": "539001",
      "name": "建信纳斯达克100指数(QDII)A人民币",
      "type": "指数型",
      "nav": 3.0103,
      "ret1w": -0.8,
      "ret1m": -3.45,
      "ret3m": -7.48,
      "ret6m": -10.97,
      "ret1y": -15.72,
      "ret2y": -2.74,
      "ret3y": 7.8
    },
    {
      "code": "530018",
      "name": "建信深证100指数增强",
      "type": "指数型",
      "nav": 2.1697,
      "ret1w": 0.3,
      "ret1m": 1.54,
      "ret3m": 0.67,
      "ret6m": -19.24,
      "ret1y": -29.8,
      "ret2y": -16.31,
      "ret3y": 3.79
    },
    {
      "code": "970195",
      "name": "兴证资管金麒麟3个月(FOF)C",
      "type": "XZZGJQL3GYFOFC",
      "nav": 0.947,
      "ret1w": 0.3,
      "ret1m": 1.23,
      "ret3m": -0.9,
      "ret6m": -17.92,
      "ret1y": -25.03,
      "ret2y": -14.57,
      "ret3y": 6.79
    },
    {
      "code": "970194",
      "name": "兴证资管金麒麟3个月(FOF)A",
      "type": "XZZGJQL3GYFOFA",
      "nav": 0.9506,
      "ret1w": 0.3,
      "ret1m": 1.24,
      "ret3m": -0.89,
      "ret6m": -17.76,
      "ret1y": -24.76,
      "ret2y": -14.48,
      "ret3y": 6.51
    },
    {
      "code": "952313",
      "name": "国泰海通君得益三个月持有混合(FOF)C",
      "type": "GTHTJDYSGYCYHHFOFC",
      "nav": 1.2081,
      "ret1w": 0.1,
      "ret1m": -0.06,
      "ret3m": -0.58,
      "ret6m": -11.38,
      "ret1y": -22.85,
      "ret2y": -11.38,
      "ret3y": 5.31
    },
    {
      "code": "952013",
      "name": "国泰海通君得益三个月持有混合(FOF)A",
      "type": "GTHTJDYSGYCYHHFOFA",
      "nav": 1.2371,
      "ret1w": 0.1,
      "ret1m": -0.06,
      "ret3m": -0.55,
      "ret6m": -11.3,
      "ret1y": -22.71,
      "ret2y": -11.03,
      "ret3y": 6.15
    },
    {
      "code": "890008",
      "name": "长江智选3个月持有混合(FOF)A",
      "type": "CJZX3GYCYHHFOFA",
      "nav": 1.7417,
      "ret1w": 2.47,
      "ret1m": 0.65,
      "ret3m": 4.63,
      "ret6m": -10.74,
      "ret1y": -27.52,
      "ret2y": -7.36,
      "ret3y": 19.97
    },
    {
      "code": "881011",
      "name": "招商资管睿丰三个月持有期债券C",
      "type": "ZSZGRFSGYCYQZQC",
      "nav": 1.153,
      "ret1w": -0.11,
      "ret1m": -0.08,
      "ret3m": 0.31,
      "ret6m": -0.83,
      "ret1y": -1.61,
      "ret2y": 0.69,
      "ret3y": 3.54
    },
    {
      "code": "881010",
      "name": "招商资管睿丰三个月持有期债券A",
      "type": "ZSZGRFSGYCYQZQA",
      "nav": 1.1737,
      "ret1w": -0.11,
      "ret1m": -0.08,
      "ret3m": 0.33,
      "ret6m": -0.75,
      "ret1y": -1.46,
      "ret2y": 1.0,
      "ret3y": 4.17
    },
    {
      "code": "880002",
      "name": "招商资管招朝鑫中短债债券A",
      "type": "ZSZGZCXZDZZQA",
      "nav": 1.0897,
      "ret1w": -0.01,
      "ret1m": 0.04,
      "ret3m": 0.29,
      "ret6m": 0.42,
      "ret1y": 0.84,
      "ret2y": 1.89,
      "ret3y": 3.0
    },
    {
      "code": "750003",
      "name": "安信目标收益债券C",
      "type": "AXMBSYZQC",
      "nav": 1.4118,
      "ret1w": -0.02,
      "ret1m": 0.04,
      "ret3m": 0.23,
      "ret6m": 0.18,
      "ret1y": 0.28,
      "ret2y": 0.63,
      "ret3y": 2.94
    },
    {
      "code": "750002",
      "name": "安信目标收益债券A",
      "type": "AXMBSYZQA",
      "nav": 1.4658,
      "ret1w": -0.02,
      "ret1m": 0.05,
      "ret3m": 0.27,
      "ret6m": 0.28,
      "ret1y": 0.49,
      "ret2y": 1.04,
      "ret3y": 3.77
    },
    {
      "code": "720003",
      "name": "财通收益增强债券A",
      "type": "CTSYZQZQA",
      "nav": 1.8232,
      "ret1w": -0.24,
      "ret1m": -0.4,
      "ret3m": 1.41,
      "ret6m": -14.48,
      "ret1y": -16.39,
      "ret2y": 5.52,
      "ret3y": 26.23
    },
    {
      "code": "720002",
      "name": "财通可转债债券A",
      "type": "CTKZZZQA",
      "nav": 0.9652,
      "ret1w": -0.57,
      "ret1m": -1.01,
      "ret3m": 1.09,
      "ret6m": -21.62,
      "ret1y": -24.76,
      "ret2y": -14.77,
      "ret3y": 0.55
    }
  ],
  "fundHistories": {
    "671030": [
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
      }
    ],
    "580008": [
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
      }
    ],
    "540010": [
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
      }
    ],
    "540009": [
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
      }
    ],
    "540008": [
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
      }
    ],
    "540007": [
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
      }
    ],
    "540006": [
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
      }
    ],
    "519975": [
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
      }
    ],
    "519965": [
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
      }
    ],
    "519935": [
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
      }
    ],
    "519714": [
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
      }
    ],
    "519673": [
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
      }
    ],
    "519606": [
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
      }
    ],
    "519193": [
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
      }
    ],
    "501219": [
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
      }
    ],
    "501201": [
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
      }
    ],
    "450009": [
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
      }
    ],
    "399011": [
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
      }
    ],
    "376510": [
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
      }
    ],
    "360001": [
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
      }
    ],
    "970185": [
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
      }
    ],
    "970184": [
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
      }
    ],
    "970121": [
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
      }
    ],
    "970119": [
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
      }
    ],
    "970069": [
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
      }
    ],
    "970067": [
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
      }
    ],
    "959991": [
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
      }
    ],
    "952099": [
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
      }
    ],
    "952035": [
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
      }
    ],
    "952004": [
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
      }
    ],
    "881007": [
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
      }
    ],
    "880007": [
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
      }
    ],
    "770001": [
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
      }
    ],
    "762001": [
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
      }
    ],
    "750005": [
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
      }
    ],
    "750001": [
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
      }
    ],
    "740001": [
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
      }
    ],
    "730002": [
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
      }
    ],
    "730001": [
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
      }
    ],
    "720001": [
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
      }
    ]
  },
  "fundPremium": [
    {
      "code": "671030",
      "name": "西部利得事件驱动股票A",
      "type": "股票型",
      "discount": -0.14,
      "nav": 4.0795,
      "price": 4.0795,
      "signal": "正常"
    },
    {
      "code": "580008",
      "name": "东吴新产业精选股票A",
      "type": "股票型",
      "discount": -0.06,
      "nav": 2.7236,
      "price": 2.7236,
      "signal": "正常"
    },
    {
      "code": "540010",
      "name": "汇丰晋信科技先锋股票",
      "type": "股票型",
      "discount": -0.28,
      "nav": 3.5287,
      "price": 3.5287,
      "signal": "正常"
    },
    {
      "code": "540009",
      "name": "汇丰晋信消费红利股票",
      "type": "股票型",
      "discount": -0.07,
      "nav": 0.805,
      "price": 0.805,
      "signal": "正常"
    },
    {
      "code": "540008",
      "name": "汇丰晋信低碳先锋股票A",
      "type": "股票型",
      "discount": -0.23,
      "nav": 1.8406,
      "price": 1.8406,
      "signal": "正常"
    },
    {
      "code": "540007",
      "name": "汇丰晋信中小盘股票",
      "type": "股票型",
      "discount": -0.11,
      "nav": 2.4959,
      "price": 2.4959,
      "signal": "正常"
    },
    {
      "code": "540006",
      "name": "汇丰晋信大盘股票A",
      "type": "股票型",
      "discount": -0.11,
      "nav": 5.2921,
      "price": 5.2921,
      "signal": "正常"
    },
    {
      "code": "519975",
      "name": "长信量化中小盘股票A",
      "type": "股票型",
      "discount": -0.15,
      "nav": 1.66,
      "price": 1.66,
      "signal": "正常"
    },
    {
      "code": "519965",
      "name": "长信量化多策略股票A",
      "type": "股票型",
      "discount": -0.05,
      "nav": 1.1155,
      "price": 1.1155,
      "signal": "正常"
    },
    {
      "code": "519935",
      "name": "长信创新驱动股票A",
      "type": "股票型",
      "discount": -0.09,
      "nav": 2.496,
      "price": 2.496,
      "signal": "正常"
    },
    {
      "code": "519714",
      "name": "交银消费新驱动股票A",
      "type": "股票型",
      "discount": -0.04,
      "nav": 1.218,
      "price": 1.218,
      "signal": "正常"
    },
    {
      "code": "519673",
      "name": "银河康乐股票A",
      "type": "股票型",
      "discount": -0.07,
      "nav": 2.106,
      "price": 2.106,
      "signal": "正常"
    },
    {
      "code": "519606",
      "name": "国泰金鑫股票A",
      "type": "股票型",
      "discount": -0.03,
      "nav": 1.3623,
      "price": 1.3623,
      "signal": "正常"
    },
    {
      "code": "519193",
      "name": "万家消费成长A",
      "type": "股票型",
      "discount": -0.02,
      "nav": 1.9313,
      "price": 1.9313,
      "signal": "正常"
    },
    {
      "code": "501219",
      "name": "华夏智胜先锋股票(LOF)A",
      "type": "股票型",
      "discount": -0.07,
      "nav": 1.418,
      "price": 1.418,
      "signal": "正常"
    },
    {
      "code": "501201",
      "name": "红土创新科技创新股票(LOF)A",
      "type": "股票型",
      "discount": -0.06,
      "nav": 1.4359,
      "price": 1.4359,
      "signal": "正常"
    },
    {
      "code": "450009",
      "name": "国富中小盘股票A",
      "type": "股票型",
      "discount": -0.06,
      "nav": 2.6452,
      "price": 2.6452,
      "signal": "正常"
    },
    {
      "code": "399011",
      "name": "中海医疗保健主题股票A",
      "type": "股票型",
      "discount": 0.03,
      "nav": 0.902,
      "price": 0.902,
      "signal": "正常"
    },
    {
      "code": "376510",
      "name": "摩根大盘蓝筹股票A",
      "type": "股票型",
      "discount": -0.04,
      "nav": 2.5029,
      "price": 2.5029,
      "signal": "正常"
    },
    {
      "code": "360001",
      "name": "光大量化股票A",
      "type": "股票型",
      "discount": -0.05,
      "nav": 1.1891,
      "price": 1.1891,
      "signal": "正常"
    }
  ],
  "fundRiskMetrics": [
    {
      "code": "671030",
      "name": "西部利得事件驱动股票A",
      "type": "股票型",
      "maxDrawdown": 4.06,
      "sharpe": -2.45,
      "calmar": -2.45
    },
    {
      "code": "580008",
      "name": "东吴新产业精选股票A",
      "type": "股票型",
      "maxDrawdown": 1.65,
      "sharpe": -7.43,
      "calmar": -7.43
    },
    {
      "code": "540010",
      "name": "汇丰晋信科技先锋股票",
      "type": "股票型",
      "maxDrawdown": 8.42,
      "sharpe": -4.41,
      "calmar": -4.41
    },
    {
      "code": "540009",
      "name": "汇丰晋信消费红利股票",
      "type": "股票型",
      "maxDrawdown": 2.16,
      "sharpe": 3.24,
      "calmar": 3.24
    },
    {
      "code": "540008",
      "name": "汇丰晋信低碳先锋股票A",
      "type": "股票型",
      "maxDrawdown": 6.76,
      "sharpe": -2.75,
      "calmar": -2.75
    },
    {
      "code": "540007",
      "name": "汇丰晋信中小盘股票",
      "type": "股票型",
      "maxDrawdown": 3.44,
      "sharpe": -2.21,
      "calmar": -2.21
    },
    {
      "code": "540006",
      "name": "汇丰晋信大盘股票A",
      "type": "股票型",
      "maxDrawdown": 3.25,
      "sharpe": -0.04,
      "calmar": -0.04
    },
    {
      "code": "519975",
      "name": "长信量化中小盘股票A",
      "type": "股票型",
      "maxDrawdown": 4.56,
      "sharpe": -2.75,
      "calmar": -2.75
    },
    {
      "code": "519965",
      "name": "长信量化多策略股票A",
      "type": "股票型",
      "maxDrawdown": 1.47,
      "sharpe": -3.68,
      "calmar": -3.68
    },
    {
      "code": "519935",
      "name": "长信创新驱动股票A",
      "type": "股票型",
      "maxDrawdown": 2.62,
      "sharpe": -4.82,
      "calmar": -4.82
    },
    {
      "code": "519714",
      "name": "交银消费新驱动股票A",
      "type": "股票型",
      "maxDrawdown": 1.24,
      "sharpe": 3.07,
      "calmar": 3.07
    },
    {
      "code": "519673",
      "name": "银河康乐股票A",
      "type": "股票型",
      "maxDrawdown": 2.1,
      "sharpe": -0.82,
      "calmar": -0.82
    },
    {
      "code": "519606",
      "name": "国泰金鑫股票A",
      "type": "股票型",
      "maxDrawdown": 0.96,
      "sharpe": -8.91,
      "calmar": -8.91
    },
    {
      "code": "519193",
      "name": "万家消费成长A",
      "type": "股票型",
      "maxDrawdown": 0.54,
      "sharpe": 1.1,
      "calmar": 1.1
    },
    {
      "code": "501219",
      "name": "华夏智胜先锋股票(LOF)A",
      "type": "股票型",
      "maxDrawdown": 2.22,
      "sharpe": -3.27,
      "calmar": -3.27
    },
    {
      "code": "501201",
      "name": "红土创新科技创新股票(LOF)A",
      "type": "股票型",
      "maxDrawdown": 1.83,
      "sharpe": -8.62,
      "calmar": -8.62
    },
    {
      "code": "450009",
      "name": "国富中小盘股票A",
      "type": "股票型",
      "maxDrawdown": 1.92,
      "sharpe": 0.5,
      "calmar": 0.5
    },
    {
      "code": "399011",
      "name": "中海医疗保健主题股票A",
      "type": "股票型",
      "maxDrawdown": 0.83,
      "sharpe": 1.03,
      "calmar": 1.03
    },
    {
      "code": "376510",
      "name": "摩根大盘蓝筹股票A",
      "type": "股票型",
      "maxDrawdown": 1.2,
      "sharpe": 1.85,
      "calmar": 1.85
    },
    {
      "code": "360001",
      "name": "光大量化股票A",
      "type": "股票型",
      "maxDrawdown": 1.47,
      "sharpe": -1.44,
      "calmar": -1.44
    }
  ],
  "news": [
    {
      "title": "中央经济工作会议将“培育和激发内需潜力”列为做好明年经济工作要把握的几个重大问题之首，提出“要整体优化扩大内需政策，推动消费扩容提质”。近日，国家发展改革委、财政部等多部门分别召开会议，传达学习贯彻中央经济工作会议精神，部署明年重点工作。优化支持政策，推动消费扩容提质成为多部门发力方向之一。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "02:04",
      "impact": "neutral"
    },
    {
      "title": "财政部、国家医保局日前发布《中央财政城乡居民基本医疗保险和护理保险补助资金管理办法》（下称“办法”），首次以专门办法明确中央财政对居民参加长期护理保险（下称“长护险”）给予补助资金，补助资金从2026年开始下达。国家医保局官微近日表示，国家医保局落实《关于加快建立长期护理保险制度的意见》（下称“意见”），推动长护险从制度试点探索转向全国建制、全面推行。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "02:04",
      "impact": "neutral"
    },
    {
      "title": "2026年，面对老问题叠加新挑战，我国经济破浪前行，动能向新、结构向优的态势更趋明显。回望这一年，经济运行的脉动、产业迭代的脚步、市场冷暖的变化，浓缩在一个个高频出现的词汇当中——它们既是政策风向、产业变迁、市场情绪的直观记录，也是观察这一年发展成色的切口。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "02:03",
      "impact": "neutral"
    },
    {
      "title": "时报数说 | 前11个月我国职工医保费收入同比增长6.9%",
      "tag": "快讯",
      "source": "东方财富",
      "time": "01:59",
      "impact": "neutral"
    },
    {
      "title": "据新华社电中共中央政治局常委、国务院总理李强12月14日至16日在安徽、河南调研。他强调，要深入贯彻落实习近平总书记关于“三农”工作的重要论述，按照中央经济工作会议部署，把“三农”工作放在中国式现代化全局中推进，毫不放松抓好粮食生产，毫不放松巩固拓展脱贫攻坚成果，持续筑牢农业农村发展基础，更好促进农民增收，扎实推进乡村全面振兴。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "01:59",
      "impact": "neutral"
    },
    {
      "title": "12月16日，国家卫生健康委印发“十五五”大型医用设备配置的规划数量和标准的通知（以下简称“通知”）。总体目标是立足“十五五”时期重要战略定位，落实健康优先发展战略要求，充分发挥大型医用设备配置管理宏观调控作用，推动优质医疗资源扩容下沉和区域均衡布局，增强医疗服务均衡性和可及性，提升设备配置质量和使用效益，促进卫生健康事业高质量发展，支持和服务健康中国建设。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "01:59",
      "impact": "neutral"
    },
    {
      "title": "2027年，我国将实施更加积极有效的财政政策。在延续“更加积极”取向、确保财政支出规模只增不减的同时，如何让财政资金花出更大效果，将成为明年政策实施的关键考验。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "01:59",
      "impact": "neutral"
    },
    {
      "title": "近期，对于固态电池产业化的讨论不断升温。多家券商将2027年前后的小批量量产视为产业化的关键节点，但也有声音认为，固态电池相关技术瓶颈尚未突破、装车时点反复推迟，产业化进程已明显降温。要看清当前固态电池产业链的真实情况，需厘清三个问题：产业发展是否在实质推进、需求基础是否足够多元、技术规律如何影响量产节奏。其一，固态电池产业化正由预期驱动转向实质落地。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "01:15",
      "impact": "neutral"
    },
    {
      "title": "近日，中国证监会党委书记、主席吴清主持召开党委（扩大）会议，深入学习中央经济工作会议精神，落实国务院常务会议和全国金融系统工作会议要求，研究部署贯彻落实举措。会议强调，紧扣激发内需潜力，支持新型消费、现代服务业以及传统产业等领域优质企业融资发展。引导上述领域优质企业借助资本市场发展壮大，是资本市场服务实体经济的应有之义。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "01:15",
      "impact": "neutral"
    },
    {
      "title": "近日召开的中央经济工作会议提出，完善资本市场稳市机制，促进资本市场平稳健康发展。上市公司是市场之基，其质量和投资价值，直接关系到市场资源配置效率，也影响着亿万投资者的回报预期。企业能否立足自身发展节奏，把经营做稳、把产业做深、把治理理顺，对资本市场平稳健康发展意义重大。稳住经营底盘，积蓄长期增长后劲。当前A股市场生态持续完善，优质资源逐步向主业清晰、经营稳健的企业集中。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "01:15",
      "impact": "neutral"
    }
  ],
  "sentimentIndex": {
    "score": 50,
    "label": "中性",
    "upDownRatio": "3,218/1,390",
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
