// 基金分析工作台 - 数据层
// 数据源: 腾讯行情 + 东方财富公开API
// 自动生成于 2026-12-26 16:13:33
// 交易日数据, 仅供参考
window.fundData = {
  "updateTime": "2026-12-26 16:13 · 收市",
  "marketStatus": "closed",
  "dataSource": "腾讯行情 + 东方财富",
  "tradingDate": "2026-12-25",
  "indices": [
    {
      "name": "上证指数",
      "code": "000001",
      "value": 3557.74,
      "change": -25.98,
      "changePct": "-0.72%",
      "high": 3600.39,
      "low": 3555.59,
      "volume": 386261986.0,
      "amount": 556386300000.0
    },
    {
      "name": "深证成指",
      "code": "399001",
      "value": 10310.05,
      "change": -168.01,
      "changePct": "-1.60%",
      "high": 10519.89,
      "low": 10310.05,
      "volume": 516677661.0,
      "amount": 670110910000.0
    },
    {
      "name": "创业板指",
      "code": "399006",
      "value": 2189.33,
      "change": -48.71,
      "changePct": "-2.18%",
      "high": 2250.14,
      "low": 2189.33,
      "volume": 145965306.0,
      "amount": 304665020000.0
    },
    {
      "name": "科创50",
      "code": "000688",
      "value": 1234.62,
      "change": -28.44,
      "changePct": "-2.25%",
      "high": 1266.81,
      "low": 1219.84,
      "volume": 9324841.0,
      "amount": 72665330000.0
    },
    {
      "name": "沪深300",
      "code": "000300",
      "value": 3902.84,
      "change": -26.66,
      "changePct": "-0.68%",
      "high": 3945.18,
      "low": 3900.68,
      "volume": 129401374.0,
      "amount": 305480980000.0
    },
    {
      "name": "中证500",
      "code": "000905",
      "value": 6317.77,
      "change": -93.88,
      "changePct": "-1.46%",
      "high": 6459.3,
      "low": 6317.42,
      "volume": 119981595.0,
      "amount": 202596820000.0
    }
  ],
  "marketKPIs": {
    "totalAmount": {
      "val": "2.11万亿",
      "label": "成交额",
      "rawAmount": 2111905360000.0,
      "change": ""
    },
    "upDown": {
      "val": "1,814/2,092",
      "label": "涨/跌家数",
      "rawUp": 1814,
      "rawDown": 2092,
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
    "totalInflow": 4.96,
    "totalOutflow": 0,
    "netFlow": 4.96,
    "netFlowTrend": [
      0.99,
      1.98,
      2.98,
      3.97,
      4.96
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
      "inflow": 2.31,
      "pct": 0.77
    },
    {
      "name": "券商",
      "inflow": 1.88,
      "pct": 0.44
    },
    {
      "name": "白酒",
      "inflow": 1.19,
      "pct": 0.43
    },
    {
      "name": "食品",
      "inflow": 0.04,
      "pct": 0.18
    },
    {
      "name": "农业",
      "inflow": 0.0,
      "pct": 0.0
    },
    {
      "name": "基建",
      "inflow": -0.01,
      "pct": -0.63
    },
    {
      "name": "计算机",
      "inflow": -0.05,
      "pct": -1.02
    },
    {
      "name": "家电",
      "inflow": -0.12,
      "pct": -1.27
    },
    {
      "name": "钢铁",
      "inflow": -0.13,
      "pct": -1.21
    },
    {
      "name": "云计算",
      "inflow": -0.15,
      "pct": -1.51
    },
    {
      "name": "游戏",
      "inflow": -0.16,
      "pct": -2.51
    },
    {
      "name": "新能源",
      "inflow": -0.17,
      "pct": -0.83
    },
    {
      "name": "新能源车",
      "inflow": -0.26,
      "pct": -0.41
    },
    {
      "name": "光伏",
      "inflow": -0.31,
      "pct": -2.08
    },
    {
      "name": "有色",
      "inflow": -0.57,
      "pct": -0.61
    },
    {
      "name": "军工",
      "inflow": -0.6,
      "pct": -0.85
    },
    {
      "name": "医药",
      "inflow": -0.68,
      "pct": -0.78
    },
    {
      "name": "创新药",
      "inflow": -0.7,
      "pct": -1.28
    },
    {
      "name": "煤炭",
      "inflow": -0.8,
      "pct": -0.83
    },
    {
      "name": "医疗",
      "inflow": -0.91,
      "pct": -1.75
    }
  ],
  "sectors": [
    {
      "name": "银行",
      "code": "512800",
      "price": 0.915,
      "changePct": 0.77,
      "change": 0.007,
      "turnover": 7.7
    },
    {
      "name": "券商",
      "code": "512000",
      "price": 0.458,
      "changePct": 0.44,
      "change": 0.002,
      "turnover": 6.28
    },
    {
      "name": "白酒",
      "code": "512690",
      "price": 0.471,
      "changePct": 0.43,
      "change": 0.002,
      "turnover": 3.95
    },
    {
      "name": "食品",
      "code": "515710",
      "price": 0.546,
      "changePct": 0.18,
      "change": 0.001,
      "turnover": 0.14
    },
    {
      "name": "农业",
      "code": "159825",
      "price": 0.712,
      "changePct": 0.0,
      "change": 0.0,
      "turnover": 0.21
    },
    {
      "name": "新能源车",
      "code": "515030",
      "price": 1.227,
      "changePct": -0.41,
      "change": -0.005,
      "turnover": 0.88
    },
    {
      "name": "有色",
      "code": "512400",
      "price": 1.293,
      "changePct": -0.61,
      "change": -0.008,
      "turnover": 1.91
    },
    {
      "name": "基建",
      "code": "516950",
      "price": 0.952,
      "changePct": -0.63,
      "change": -0.006,
      "turnover": 0.05
    },
    {
      "name": "医药",
      "code": "512010",
      "price": 0.381,
      "changePct": -0.78,
      "change": -0.003,
      "turnover": 2.27
    },
    {
      "name": "新能源",
      "code": "516160",
      "price": 1.785,
      "changePct": -0.83,
      "change": -0.015,
      "turnover": 0.58
    },
    {
      "name": "煤炭",
      "code": "515220",
      "price": 1.195,
      "changePct": -0.83,
      "change": -0.01,
      "turnover": 2.67
    },
    {
      "name": "军工",
      "code": "512660",
      "price": 0.934,
      "changePct": -0.85,
      "change": -0.008,
      "turnover": 2.01
    },
    {
      "name": "计算机",
      "code": "512720",
      "price": 0.973,
      "changePct": -1.02,
      "change": -0.01,
      "turnover": 0.17
    },
    {
      "name": "钢铁",
      "code": "515210",
      "price": 0.981,
      "changePct": -1.21,
      "change": -0.012,
      "turnover": 0.44
    },
    {
      "name": "家电",
      "code": "159996",
      "price": 1.394,
      "changePct": -1.27,
      "change": -0.018,
      "turnover": 0.4
    },
    {
      "name": "创新药",
      "code": "159992",
      "price": 0.773,
      "changePct": -1.28,
      "change": -0.01,
      "turnover": 2.32
    },
    {
      "name": "云计算",
      "code": "516510",
      "price": 1.368,
      "changePct": -1.51,
      "change": -0.021,
      "turnover": 0.5
    },
    {
      "name": "医疗",
      "code": "512170",
      "price": 0.337,
      "changePct": -1.75,
      "change": -0.006,
      "turnover": 3.04
    },
    {
      "name": "光伏",
      "code": "515790",
      "price": 0.613,
      "changePct": -2.08,
      "change": -0.013,
      "turnover": 1.04
    },
    {
      "name": "游戏",
      "code": "516010",
      "price": 0.894,
      "changePct": -2.51,
      "change": -0.023,
      "turnover": 0.54
    },
    {
      "name": "人工智能",
      "code": "515980",
      "price": 0.733,
      "changePct": -2.53,
      "change": -0.019,
      "turnover": 0.63
    },
    {
      "name": "地产",
      "code": "512200",
      "price": 0.989,
      "changePct": -3.04,
      "change": -0.031,
      "turnover": 1.74
    },
    {
      "name": "电子",
      "code": "515260",
      "price": 0.562,
      "changePct": -3.1,
      "change": -0.018,
      "turnover": 0.35
    },
    {
      "name": "半导体",
      "code": "512480",
      "price": 0.728,
      "changePct": -3.19,
      "change": -0.024,
      "turnover": 8.49
    },
    {
      "name": "芯片",
      "code": "159995",
      "price": 0.789,
      "changePct": -3.19,
      "change": -0.026,
      "turnover": 4.77
    },
    {
      "name": "传媒",
      "code": "512980",
      "price": 0.728,
      "changePct": -3.83,
      "change": -0.029,
      "turnover": 1.79
    },
    {
      "name": "5G",
      "code": "515050",
      "price": 0.567,
      "changePct": -3.9,
      "change": -0.023,
      "turnover": 4.32
    },
    {
      "name": "通信",
      "code": "515880",
      "price": 0.362,
      "changePct": -4.23,
      "change": -0.016,
      "turnover": 14.14
    }
  ],
  "etfFlow": [
    {
      "name": "券商ETF",
      "code": "512000",
      "price": 0.458,
      "changePct": 0.44,
      "amount": 6.28,
      "netFlow": 1.57
    },
    {
      "name": "新能源ETF",
      "code": "516160",
      "price": 1.785,
      "changePct": -0.83,
      "amount": 0.58,
      "netFlow": -0.14
    },
    {
      "name": "医药ETF",
      "code": "512010",
      "price": 0.381,
      "changePct": -0.78,
      "amount": 2.27,
      "netFlow": -0.57
    },
    {
      "name": "半导体ETF",
      "code": "512480",
      "price": 0.728,
      "changePct": -3.19,
      "amount": 8.49,
      "netFlow": -2.12
    },
    {
      "name": "沪深300ETF",
      "code": "159919",
      "price": 4.158,
      "changePct": -0.45,
      "amount": 9.91,
      "netFlow": -2.48
    },
    {
      "name": "沪深300ETF",
      "code": "510310",
      "price": 3.869,
      "changePct": -0.49,
      "amount": 10.94,
      "netFlow": -2.73
    },
    {
      "name": "上证50ETF",
      "code": "510050",
      "price": 2.826,
      "changePct": -0.14,
      "amount": 14.48,
      "netFlow": -3.62
    },
    {
      "name": "中证500ETF",
      "code": "510500",
      "price": 6.365,
      "changePct": -1.27,
      "amount": 19.88,
      "netFlow": -4.97
    },
    {
      "name": "沪深300ETF",
      "code": "510300",
      "price": 3.978,
      "changePct": -0.7,
      "amount": 37.44,
      "netFlow": -9.36
    },
    {
      "name": "科创50ETF",
      "code": "588000",
      "price": 1.309,
      "changePct": -2.02,
      "amount": 81.61,
      "netFlow": -20.4
    }
  ],
  "nationalTeamETF": [
    {
      "name": "华泰柏瑞沪深300ETF",
      "code": "510300",
      "price": 3.978,
      "changePct": -0.7,
      "amount": 37.44,
      "share": "--",
      "shareChange": "--",
      "status": "正常"
    },
    {
      "name": "华夏上证50ETF",
      "code": "510050",
      "price": 2.826,
      "changePct": -0.14,
      "amount": 14.48,
      "share": "--",
      "shareChange": "--",
      "status": "正常"
    },
    {
      "name": "南方中证500ETF",
      "code": "510500",
      "price": 6.365,
      "changePct": -1.27,
      "amount": 19.88,
      "share": "--",
      "shareChange": "--",
      "status": "正常"
    },
    {
      "name": "嘉实沪深300ETF",
      "code": "159919",
      "price": 4.158,
      "changePct": -0.45,
      "amount": 9.91,
      "share": "--",
      "shareChange": "--",
      "status": "正常"
    },
    {
      "name": "易方达沪深300ETF",
      "code": "510310",
      "price": 3.869,
      "changePct": -0.49,
      "amount": 10.94,
      "share": "--",
      "shareChange": "--",
      "status": "正常"
    }
  ],
  "sectorCrowding": [
    {
      "name": "银行",
      "turnover": 7.7,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "券商",
      "turnover": 6.28,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "白酒",
      "turnover": 3.95,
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
      "name": "农业",
      "turnover": 0.21,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "新能源车",
      "turnover": 0.88,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "有色",
      "turnover": 1.91,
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
      "name": "医药",
      "turnover": 2.27,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "新能源",
      "turnover": 0.58,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "煤炭",
      "turnover": 2.67,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "军工",
      "turnover": 2.01,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "计算机",
      "turnover": 0.17,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "钢铁",
      "turnover": 0.44,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "家电",
      "turnover": 0.4,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "创新药",
      "turnover": 2.32,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "云计算",
      "turnover": 0.5,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "医疗",
      "turnover": 3.04,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "光伏",
      "turnover": 1.04,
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
    }
  ],
  "funds": [
    {
      "code": "671030",
      "name": "西部利得事件驱动股票A",
      "type": "股票型",
      "nav": 3.9928,
      "ret1w": -3.56,
      "ret1m": -0.03,
      "ret3m": 18.7,
      "ret6m": -14.63,
      "ret1y": -21.21,
      "ret2y": 0.51,
      "ret3y": 64.32
    },
    {
      "code": "580008",
      "name": "东吴新产业精选股票A",
      "type": "股票型",
      "nav": 2.0576,
      "ret1w": -2.7,
      "ret1m": -10.23,
      "ret3m": -4.07,
      "ret6m": -39.78,
      "ret1y": -53.17,
      "ret2y": -38.08,
      "ret3y": -10.27
    },
    {
      "code": "540010",
      "name": "汇丰晋信科技先锋股票",
      "type": "股票型",
      "nav": 2.8402,
      "ret1w": -6.56,
      "ret1m": -18.94,
      "ret3m": -2.07,
      "ret6m": -52.29,
      "ret1y": -60.21,
      "ret2y": -24.85,
      "ret3y": 45.68
    },
    {
      "code": "540009",
      "name": "汇丰晋信消费红利股票",
      "type": "股票型",
      "nav": 0.8026,
      "ret1w": 0.38,
      "ret1m": -0.27,
      "ret3m": 4.44,
      "ret6m": 15.85,
      "ret1y": 25.0,
      "ret2y": 0.43,
      "ret3y": 4.0
    },
    {
      "code": "540008",
      "name": "汇丰晋信低碳先锋股票A",
      "type": "股票型",
      "nav": 1.7399,
      "ret1w": -1.29,
      "ret1m": -1.81,
      "ret3m": -1.14,
      "ret6m": -11.71,
      "ret1y": -26.23,
      "ret2y": -37.58,
      "ret3y": -24.55
    },
    {
      "code": "540007",
      "name": "汇丰晋信中小盘股票",
      "type": "股票型",
      "nav": 2.3869,
      "ret1w": -1.41,
      "ret1m": -3.32,
      "ret3m": 0.42,
      "ret6m": -10.76,
      "ret1y": -17.16,
      "ret2y": -33.49,
      "ret3y": -0.47
    },
    {
      "code": "540006",
      "name": "汇丰晋信大盘股票A",
      "type": "股票型",
      "nav": 5.2709,
      "ret1w": -0.12,
      "ret1m": 0.29,
      "ret3m": 2.98,
      "ret6m": -0.26,
      "ret1y": 3.34,
      "ret2y": -3.38,
      "ret3y": 28.36
    },
    {
      "code": "519975",
      "name": "长信量化中小盘股票A",
      "type": "股票型",
      "nav": 1.633,
      "ret1w": -1.8,
      "ret1m": -1.33,
      "ret3m": 11.24,
      "ret6m": -16.47,
      "ret1y": -26.24,
      "ret2y": -12.63,
      "ret3y": 19.55
    },
    {
      "code": "519965",
      "name": "长信量化多策略股票A",
      "type": "股票型",
      "nav": 1.0695,
      "ret1w": -1.55,
      "ret1m": -3.76,
      "ret3m": 3.59,
      "ret6m": -19.77,
      "ret1y": -29.31,
      "ret2y": -16.78,
      "ret3y": 0.61
    },
    {
      "code": "519935",
      "name": "长信创新驱动股票A",
      "type": "股票型",
      "nav": 2.408,
      "ret1w": -1.75,
      "ret1m": -3.64,
      "ret3m": 2.56,
      "ret6m": -29.11,
      "ret1y": -43.73,
      "ret2y": -1.47,
      "ret3y": 90.66
    },
    {
      "code": "519714",
      "name": "交银消费新驱动股票A",
      "type": "股票型",
      "nav": 1.221,
      "ret1w": -0.16,
      "ret1m": 0.25,
      "ret3m": 6.54,
      "ret6m": 12.74,
      "ret1y": 21.61,
      "ret2y": -0.97,
      "ret3y": -4.39
    },
    {
      "code": "519673",
      "name": "银河康乐股票A",
      "type": "股票型",
      "nav": 2.098,
      "ret1w": -2.51,
      "ret1m": -0.94,
      "ret3m": 7.1,
      "ret6m": -13.73,
      "ret1y": -6.92,
      "ret2y": -15.2,
      "ret3y": -0.24
    },
    {
      "code": "519606",
      "name": "国泰金鑫股票A",
      "type": "股票型",
      "nav": 1.1844,
      "ret1w": -3.28,
      "ret1m": -11.63,
      "ret3m": 6.69,
      "ret6m": -31.34,
      "ret1y": -54.95,
      "ret2y": -61.9,
      "ret3y": -40.87
    },
    {
      "code": "519193",
      "name": "万家消费成长A",
      "type": "股票型",
      "nav": 1.9213,
      "ret1w": 0.0,
      "ret1m": -0.29,
      "ret3m": 2.79,
      "ret6m": 2.64,
      "ret1y": 2.88,
      "ret2y": -4.26,
      "ret3y": -0.96
    },
    {
      "code": "501219",
      "name": "华夏智胜先锋股票(LOF)A",
      "type": "股票型",
      "nav": 1.3634,
      "ret1w": -1.58,
      "ret1m": -3.39,
      "ret3m": 6.22,
      "ret6m": -18.52,
      "ret1y": -25.94,
      "ret2y": -14.66,
      "ret3y": 15.54
    },
    {
      "code": "501201",
      "name": "红土创新科技创新股票(LOF)A",
      "type": "股票型",
      "nav": 1.256,
      "ret1w": -4.84,
      "ret1m": -11.26,
      "ret3m": 4.67,
      "ret6m": -47.41,
      "ret1y": -65.02,
      "ret2y": -20.29,
      "ret3y": 31.71
    },
    {
      "code": "450009",
      "name": "国富中小盘股票A",
      "type": "股票型",
      "nav": 2.6502,
      "ret1w": -0.16,
      "ret1m": 0.5,
      "ret3m": 6.39,
      "ret6m": 2.47,
      "ret1y": 11.09,
      "ret2y": -1.26,
      "ret3y": 8.41
    },
    {
      "code": "399011",
      "name": "中海医疗保健主题股票A",
      "type": "股票型",
      "nav": 0.883,
      "ret1w": -1.89,
      "ret1m": -2.32,
      "ret3m": 3.64,
      "ret6m": -12.83,
      "ret1y": -5.96,
      "ret2y": -14.19,
      "ret3y": -14.02
    },
    {
      "code": "376510",
      "name": "摩根大盘蓝筹股票A",
      "type": "股票型",
      "nav": 2.5362,
      "ret1w": 0.9,
      "ret1m": 1.4,
      "ret3m": 4.77,
      "ret6m": 12.07,
      "ret1y": 16.25,
      "ret2y": 4.98,
      "ret3y": 16.58
    },
    {
      "code": "360001",
      "name": "光大量化股票A",
      "type": "股票型",
      "nav": 1.1491,
      "ret1w": -1.53,
      "ret1m": -2.96,
      "ret3m": 4.93,
      "ret6m": -13.14,
      "ret1y": -11.93,
      "ret2y": -4.48,
      "ret3y": 30.36
    },
    {
      "code": "970185",
      "name": "招商资管核心优势混合C",
      "type": "混合型",
      "nav": 0.9184,
      "ret1w": -2.26,
      "ret1m": -5.92,
      "ret3m": 4.91,
      "ret6m": -25.39,
      "ret1y": -38.5,
      "ret2y": -23.27,
      "ret3y": -1.85
    },
    {
      "code": "970184",
      "name": "招商资管核心优势混合A",
      "type": "混合型",
      "nav": 0.9782,
      "ret1w": -2.25,
      "ret1m": -5.92,
      "ret3m": 4.96,
      "ret6m": -25.32,
      "ret1y": -38.38,
      "ret2y": -22.97,
      "ret3y": -1.06
    },
    {
      "code": "970121",
      "name": "兴证资管金麒麟恒睿致远一年持有期混合C",
      "type": "混合型",
      "nav": 1.025,
      "ret1w": 0.01,
      "ret1m": -0.19,
      "ret3m": 0.16,
      "ret6m": -4.45,
      "ret1y": -8.4,
      "ret2y": -4.95,
      "ret3y": -1.12
    },
    {
      "code": "970119",
      "name": "兴证资管金麒麟恒睿致远一年持有期混合A",
      "type": "混合型",
      "nav": 1.0015,
      "ret1w": 0.01,
      "ret1m": -0.19,
      "ret3m": 0.2,
      "ret6m": -4.31,
      "ret1y": -8.13,
      "ret2y": -4.38,
      "ret3y": 0.07
    },
    {
      "code": "970069",
      "name": "兴证资管金麒麟消费升级混合C",
      "type": "混合型",
      "nav": 0.7138,
      "ret1w": 0.86,
      "ret1m": 0.48,
      "ret3m": 3.2,
      "ret6m": 1.77,
      "ret1y": -1.45,
      "ret2y": -12.0,
      "ret3y": 0.62
    },
    {
      "code": "970067",
      "name": "兴证资管金麒麟消费升级混合A",
      "type": "混合型",
      "nav": 0.733,
      "ret1w": 0.87,
      "ret1m": 0.49,
      "ret3m": 3.22,
      "ret6m": 1.9,
      "ret1y": -1.2,
      "ret2y": -11.56,
      "ret3y": 1.62
    },
    {
      "code": "959991",
      "name": "兴证资管金麒麟领先优势一年持有期混合A",
      "type": "混合型",
      "nav": 1.8139,
      "ret1w": -2.55,
      "ret1m": -8.28,
      "ret3m": -2.91,
      "ret6m": -35.54,
      "ret1y": -50.35,
      "ret2y": -13.18,
      "ret3y": 57.4
    },
    {
      "code": "952099",
      "name": "国泰海通君得鑫两年持有混合C",
      "type": "混合型",
      "nav": 2.2147,
      "ret1w": -1.42,
      "ret1m": -2.11,
      "ret3m": 3.71,
      "ret6m": -10.86,
      "ret1y": -19.07,
      "ret2y": -0.12,
      "ret3y": 41.98
    },
    {
      "code": "952035",
      "name": "国泰海通君得诚混合",
      "type": "混合型",
      "nav": 0.6854,
      "ret1w": -1.13,
      "ret1m": -1.0,
      "ret3m": 5.87,
      "ret6m": -5.13,
      "ret1y": -17.82,
      "ret2y": -18.3,
      "ret3y": -2.78
    },
    {
      "code": "952004",
      "name": "国泰海通君得明混合A",
      "type": "混合型",
      "nav": 3.7523,
      "ret1w": -1.95,
      "ret1m": -2.36,
      "ret3m": 3.1,
      "ret6m": -11.39,
      "ret1y": -25.27,
      "ret2y": 16.84,
      "ret3y": 76.47
    },
    {
      "code": "881007",
      "name": "招商资管智远成长混合C",
      "type": "混合型",
      "nav": 0.426,
      "ret1w": -1.23,
      "ret1m": -3.42,
      "ret3m": -3.49,
      "ret6m": -15.83,
      "ret1y": -34.1,
      "ret2y": -8.94,
      "ret3y": 14.03
    },
    {
      "code": "880007",
      "name": "招商资管智远成长混合A",
      "type": "混合型",
      "nav": 0.4347,
      "ret1w": -1.23,
      "ret1m": -3.42,
      "ret3m": -3.44,
      "ret6m": -15.74,
      "ret1y": -33.96,
      "ret2y": -8.56,
      "ret3y": 14.97
    },
    {
      "code": "770001",
      "name": "德邦优化A",
      "type": "混合型",
      "nav": 1.2519,
      "ret1w": -0.13,
      "ret1m": -0.62,
      "ret3m": 0.34,
      "ret6m": -1.18,
      "ret1y": 0.12,
      "ret2y": -2.85,
      "ret3y": -1.56
    },
    {
      "code": "762001",
      "name": "国金国鑫发起A",
      "type": "混合型",
      "nav": 1.0717,
      "ret1w": 0.25,
      "ret1m": -0.1,
      "ret3m": 1.95,
      "ret6m": -3.13,
      "ret1y": -4.52,
      "ret2y": -9.33,
      "ret3y": 3.04
    },
    {
      "code": "750005",
      "name": "安信平稳增长混合A",
      "type": "混合型",
      "nav": 1.1634,
      "ret1w": -0.07,
      "ret1m": -0.85,
      "ret3m": 0.31,
      "ret6m": -13.92,
      "ret1y": -31.29,
      "ret2y": -22.55,
      "ret3y": -18.47
    },
    {
      "code": "750001",
      "name": "安信灵活配置混合A",
      "type": "混合型",
      "nav": 2.6167,
      "ret1w": -0.59,
      "ret1m": -4.21,
      "ret3m": 0.14,
      "ret6m": -12.21,
      "ret1y": -11.49,
      "ret2y": -8.93,
      "ret3y": 21.58
    },
    {
      "code": "740001",
      "name": "长安宏观策略混合A",
      "type": "混合型",
      "nav": 2.022,
      "ret1w": -2.37,
      "ret1m": -7.76,
      "ret3m": 1.81,
      "ret6m": -39.3,
      "ret1y": -59.92,
      "ret2y": -18.0,
      "ret3y": 61.12
    },
    {
      "code": "730002",
      "name": "方正富邦红利精选混合A",
      "type": "混合型",
      "nav": 1.6151,
      "ret1w": 0.54,
      "ret1m": 1.31,
      "ret3m": 1.87,
      "ret6m": 7.98,
      "ret1y": 15.93,
      "ret2y": 9.9,
      "ret3y": 7.83
    },
    {
      "code": "730001",
      "name": "方正富邦创新动力混合A",
      "type": "混合型",
      "nav": 0.4686,
      "ret1w": -3.46,
      "ret1m": -6.09,
      "ret3m": 6.16,
      "ret6m": -22.8,
      "ret1y": -43.81,
      "ret2y": -20.98,
      "ret3y": -21.16
    },
    {
      "code": "720001",
      "name": "财通价值动量混合A",
      "type": "混合型",
      "nav": 7.623,
      "ret1w": -3.26,
      "ret1m": -12.98,
      "ret3m": -5.46,
      "ret6m": -47.47,
      "ret1y": -60.53,
      "ret2y": -10.1,
      "ret3y": 64.64
    },
    {
      "code": "970205",
      "name": "兴证资管金麒麟兴享增利六个月持有期债券C",
      "type": "债券型",
      "nav": 1.0383,
      "ret1w": 0.04,
      "ret1m": -0.36,
      "ret3m": -0.29,
      "ret6m": -2.5,
      "ret1y": -4.89,
      "ret2y": -2.0,
      "ret3y": 0.44
    },
    {
      "code": "970204",
      "name": "兴证资管金麒麟兴享增利六个月持有期债券A",
      "type": "债券型",
      "nav": 1.086,
      "ret1w": 0.04,
      "ret1m": -0.37,
      "ret3m": -0.28,
      "ret6m": -2.47,
      "ret1y": -4.8,
      "ret2y": -1.81,
      "ret3y": 1.04
    },
    {
      "code": "970182",
      "name": "招商资管招朝鑫中短债债券C",
      "type": "债券型",
      "nav": 1.068,
      "ret1w": -0.01,
      "ret1m": -0.01,
      "ret3m": 0.09,
      "ret6m": 0.19,
      "ret1y": 0.58,
      "ret2y": 1.42,
      "ret3y": 2.28
    },
    {
      "code": "970170",
      "name": "兴证资管金麒麟悦享添利30天滚动持有债券C",
      "type": "债券型",
      "nav": 1.1025,
      "ret1w": 0.0,
      "ret1m": 0.04,
      "ret3m": 0.07,
      "ret6m": 0.23,
      "ret1y": 0.57,
      "ret2y": 1.43,
      "ret3y": 3.48
    },
    {
      "code": "970168",
      "name": "兴证资管金麒麟悦享添利30天滚动持有债券A",
      "type": "债券型",
      "nav": 1.1126,
      "ret1w": 0.0,
      "ret1m": 0.04,
      "ret3m": 0.09,
      "ret6m": 0.28,
      "ret1y": 0.67,
      "ret2y": 1.63,
      "ret3y": 3.9
    },
    {
      "code": "970166",
      "name": "招商资管增益添彩一个月持有期中短债债券C",
      "type": "债券型",
      "nav": 1.08,
      "ret1w": -0.01,
      "ret1m": -0.04,
      "ret3m": 0.19,
      "ret6m": 0.29,
      "ret1y": 0.64,
      "ret2y": 1.42,
      "ret3y": 2.14
    },
    {
      "code": "970165",
      "name": "招商资管增益添彩一个月持有期中短债债券A",
      "type": "债券型",
      "nav": 1.0955,
      "ret1w": -0.02,
      "ret1m": -0.04,
      "ret3m": 0.21,
      "ret6m": 0.37,
      "ret1y": 0.79,
      "ret2y": 1.74,
      "ret3y": 2.79
    },
    {
      "code": "952320",
      "name": "国泰海通君得盈债券C",
      "type": "债券型",
      "nav": 0.9886,
      "ret1w": -0.55,
      "ret1m": -1.09,
      "ret3m": 1.28,
      "ret6m": -6.91,
      "ret1y": -11.67,
      "ret2y": -3.53,
      "ret3y": 1.32
    },
    {
      "code": "952024",
      "name": "国泰海通君得盛债券A",
      "type": "债券型",
      "nav": 1.1339,
      "ret1w": -0.83,
      "ret1m": -1.38,
      "ret3m": 1.88,
      "ret6m": -7.32,
      "ret1y": -11.58,
      "ret2y": -6.13,
      "ret3y": -4.17
    },
    {
      "code": "952020",
      "name": "国泰海通君得盈债券A",
      "type": "债券型",
      "nav": 0.9961,
      "ret1w": -0.55,
      "ret1m": -1.07,
      "ret3m": 1.31,
      "ret6m": -6.82,
      "ret1y": -11.5,
      "ret2y": -3.14,
      "ret3y": 2.14
    },
    {
      "code": "952001",
      "name": "国泰海通君得利短债A",
      "type": "债券型",
      "nav": 1.0442,
      "ret1w": 0.0,
      "ret1m": 0.01,
      "ret3m": 0.01,
      "ret6m": 0.06,
      "ret1y": 0.48,
      "ret2y": 1.44,
      "ret3y": 3.07
    },
    {
      "code": "890011",
      "name": "长江聚利债券型A",
      "type": "债券型",
      "nav": 1.0857,
      "ret1w": -0.44,
      "ret1m": -0.47,
      "ret3m": 0.86,
      "ret6m": -7.37,
      "ret1y": -10.18,
      "ret2y": -8.92,
      "ret3y": -2.3
    },
    {
      "code": "890005",
      "name": "长江尊利债券A",
      "type": "债券型",
      "nav": 1.199,
      "ret1w": 0.01,
      "ret1m": -0.13,
      "ret3m": 0.18,
      "ret6m": -0.41,
      "ret1y": -2.5,
      "ret2y": -0.19,
      "ret3y": 8.56
    },
    {
      "code": "881013",
      "name": "招商资管智远增利债券C",
      "type": "债券型",
      "nav": 1.1126,
      "ret1w": -0.35,
      "ret1m": -0.63,
      "ret3m": 0.48,
      "ret6m": -2.1,
      "ret1y": -5.11,
      "ret2y": -0.52,
      "ret3y": 5.4
    },
    {
      "code": "881012",
      "name": "招商资管智远增利债券A",
      "type": "债券型",
      "nav": 1.1838,
      "ret1w": -0.35,
      "ret1m": -0.64,
      "ret3m": 0.51,
      "ret6m": -2.01,
      "ret1y": -4.92,
      "ret2y": -0.13,
      "ret3y": 6.28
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
      "nav": 2.8796,
      "ret1w": 0.47,
      "ret1m": 2.72,
      "ret3m": 3.29,
      "ret6m": -4.51,
      "ret1y": 0.21,
      "ret2y": 2.58,
      "ret3y": 22.62
    },
    {
      "code": "519601",
      "name": "海富通中国海外混合",
      "type": "QDII",
      "nav": 1.6147,
      "ret1w": 0.08,
      "ret1m": 1.64,
      "ret3m": 3.32,
      "ret6m": -10.6,
      "ret1y": -24.37,
      "ret2y": -12.02,
      "ret3y": 15.47
    },
    {
      "code": "501312",
      "name": "华宝海外科技股票(QDII-LOF)A",
      "type": "QDII",
      "nav": 2.1669,
      "ret1w": 0.3,
      "ret1m": 0.91,
      "ret3m": 9.72,
      "ret6m": -13.88,
      "ret1y": -6.9,
      "ret2y": 5.57,
      "ret3y": 28.9
    },
    {
      "code": "501300",
      "name": "海富通美元债(QDII)人民币",
      "type": "QDII",
      "nav": 0.9212,
      "ret1w": -0.11,
      "ret1m": -0.24,
      "ret3m": -0.44,
      "ret6m": 0.53,
      "ret1y": -2.81,
      "ret2y": -5.37,
      "ret3y": -2.59
    },
    {
      "code": "501226",
      "name": "长城全球新能源车股票发起式(QDII)A",
      "type": "QDII",
      "nav": 2.144,
      "ret1w": 0.17,
      "ret1m": 1.09,
      "ret3m": 2.58,
      "ret6m": -21.56,
      "ret1y": -26.75,
      "ret2y": 9.17,
      "ret3y": 38.6
    },
    {
      "code": "486002",
      "name": "工银全球精选股票(QDII)",
      "type": "QDII",
      "nav": 4.262,
      "ret1w": 0.52,
      "ret1m": 2.55,
      "ret3m": 1.94,
      "ret6m": -6.33,
      "ret1y": -7.06,
      "ret2y": -4.61,
      "ret3y": 6.26
    },
    {
      "code": "460010",
      "name": "华泰柏瑞亚洲领导企业混合",
      "type": "QDII",
      "nav": 0.761,
      "ret1w": 0.4,
      "ret1m": 0.26,
      "ret3m": 6.73,
      "ret6m": -20.98,
      "ret1y": -20.15,
      "ret2y": -30.18,
      "ret3y": -15.82
    },
    {
      "code": "457001",
      "name": "国富亚洲机会股票(QDII)A",
      "type": "QDII",
      "nav": 2.0977,
      "ret1w": 1.32,
      "ret1m": -2.74,
      "ret3m": 1.31,
      "ret6m": -29.46,
      "ret1y": -34.45,
      "ret2y": 17.6,
      "ret3y": 76.83
    },
    {
      "code": "378546",
      "name": "摩根全球天然资源混合(QDII)A",
      "type": "QDII",
      "nav": 1.414,
      "ret1w": 0.51,
      "ret1m": 3.85,
      "ret3m": 4.97,
      "ret6m": -9.85,
      "ret1y": 2.65,
      "ret2y": 6.05,
      "ret3y": 47.63
    },
    {
      "code": "378006",
      "name": "摩根全球新兴市场混合(QDII)A",
      "type": "QDII",
      "nav": 1.487,
      "ret1w": 0.36,
      "ret1m": 1.65,
      "ret3m": 1.41,
      "ret6m": -15.6,
      "ret1y": -13.32,
      "ret2y": 3.64,
      "ret3y": 33.55
    },
    {
      "code": "377016",
      "name": "摩根亚太优势混合(QDII)A",
      "type": "QDII",
      "nav": 1.12,
      "ret1w": 0.77,
      "ret1m": 1.66,
      "ret3m": 0.24,
      "ret6m": -14.67,
      "ret1y": -16.49,
      "ret2y": -4.08,
      "ret3y": 15.88
    },
    {
      "code": "320017",
      "name": "诺安全球收益不动产(QDII)A",
      "type": "QDII",
      "nav": 1.329,
      "ret1w": 0.99,
      "ret1m": 2.78,
      "ret3m": 4.4,
      "ret6m": 7.61,
      "ret1y": 0.23,
      "ret2y": 9.56,
      "ret3y": -0.67
    },
    {
      "code": "270023",
      "name": "广发全球精选股票(QDII)人民币A",
      "type": "QDII",
      "nav": 5.201,
      "ret1w": 0.16,
      "ret1m": 0.36,
      "ret3m": 5.25,
      "ret6m": -19.57,
      "ret1y": -27.89,
      "ret2y": 9.69,
      "ret3y": 28.3
    },
    {
      "code": "262001",
      "name": "景顺长城大中华混合(QDII)A人民币",
      "type": "QDII",
      "nav": 1.811,
      "ret1w": 0.22,
      "ret1m": 1.29,
      "ret3m": -0.33,
      "ret6m": -15.37,
      "ret1y": -19.33,
      "ret2y": -18.57,
      "ret3y": -0.06
    },
    {
      "code": "952303",
      "name": "国泰海通中债1-3年政金债C",
      "type": "指数型",
      "nav": 1.0168,
      "ret1w": -0.02,
      "ret1m": 0.06,
      "ret3m": 0.45,
      "ret6m": 0.68,
      "ret1y": 1.22,
      "ret2y": 2.69,
      "ret3y": 3.24
    },
    {
      "code": "952003",
      "name": "国泰海通中债1-3年政金债A",
      "type": "指数型",
      "nav": 1.0045,
      "ret1w": -0.02,
      "ret1m": 0.06,
      "ret3m": 0.46,
      "ret6m": 0.71,
      "ret1y": 1.23,
      "ret2y": 2.76,
      "ret3y": 3.4
    },
    {
      "code": "740101",
      "name": "长安沪深300非周期A",
      "type": "指数型",
      "nav": 1.158,
      "ret1w": -1.11,
      "ret1m": -3.42,
      "ret3m": -0.17,
      "ret6m": -15.78,
      "ret1y": -28.3,
      "ret2y": -18.79,
      "ret3y": -5.93
    },
    {
      "code": "700002",
      "name": "平安深证300指数增强",
      "type": "指数型",
      "nav": 2.117,
      "ret1w": -1.4,
      "ret1m": -4.25,
      "ret3m": 1.68,
      "ret6m": -22.68,
      "ret1y": -34.7,
      "ret2y": -22.54,
      "ret3y": -0.42
    },
    {
      "code": "690008",
      "name": "民生中证内地资源主题指数A",
      "type": "指数型",
      "nav": 1.37,
      "ret1w": -0.36,
      "ret1m": -1.43,
      "ret3m": 5.43,
      "ret6m": -13.84,
      "ret1y": -18.07,
      "ret2y": -13.11,
      "ret3y": 30.73
    },
    {
      "code": "673101",
      "name": "西部利得沪深300指数C",
      "type": "指数型",
      "nav": 1.788,
      "ret1w": -0.52,
      "ret1m": -2.01,
      "ret3m": 1.18,
      "ret6m": -14.57,
      "ret1y": -22.67,
      "ret2y": -10.36,
      "ret3y": 3.49
    },
    {
      "code": "673100",
      "name": "西部利得沪深300指数A",
      "type": "指数型",
      "nav": 1.8415,
      "ret1w": -0.51,
      "ret1m": -2.0,
      "ret3m": 1.21,
      "ret6m": -14.49,
      "ret1y": -22.52,
      "ret2y": -10.0,
      "ret3y": 4.32
    },
    {
      "code": "660011",
      "name": "农银中证500指数A",
      "type": "指数型",
      "nav": 1.6498,
      "ret1w": -1.39,
      "ret1m": -2.36,
      "ret3m": 6.95,
      "ret6m": -16.26,
      "ret1y": -27.96,
      "ret2y": -13.44,
      "ret3y": 9.48
    },
    {
      "code": "660008",
      "name": "农银沪深300指数A",
      "type": "指数型",
      "nav": 1.5413,
      "ret1w": -0.64,
      "ret1m": -2.1,
      "ret3m": 0.12,
      "ret6m": -11.33,
      "ret1y": -20.48,
      "ret2y": -13.97,
      "ret3y": 0.76
    },
    {
      "code": "590007",
      "name": "中邮中证500指数增强A",
      "type": "指数型",
      "nav": 1.4075,
      "ret1w": -1.24,
      "ret1m": -2.26,
      "ret3m": 5.89,
      "ret6m": -9.15,
      "ret1y": -14.57,
      "ret2y": -7.25,
      "ret3y": 16.8
    },
    {
      "code": "585001",
      "name": "东吴中证新兴指数",
      "type": "指数型",
      "nav": 1.3811,
      "ret1w": -1.83,
      "ret1m": -6.14,
      "ret3m": -1.29,
      "ret6m": -27.5,
      "ret1y": -43.46,
      "ret2y": -23.88,
      "ret3y": -0.67
    },
    {
      "code": "540012",
      "name": "汇丰晋信恒生龙头指数A",
      "type": "指数型",
      "nav": 1.9809,
      "ret1w": 0.07,
      "ret1m": -0.51,
      "ret3m": 0.05,
      "ret6m": -4.47,
      "ret1y": -3.26,
      "ret2y": -10.57,
      "ret3y": 3.01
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
      "nav": 2.0717,
      "ret1w": -1.18,
      "ret1m": -4.27,
      "ret3m": -0.49,
      "ret6m": -22.16,
      "ret1y": -35.41,
      "ret2y": -22.71,
      "ret3y": -2.12
    },
    {
      "code": "530015",
      "name": "建信深证基本面60ETF联接A",
      "type": "指数型",
      "nav": 2.4282,
      "ret1w": -0.19,
      "ret1m": -0.18,
      "ret3m": 0.54,
      "ret6m": -4.25,
      "ret1y": -6.67,
      "ret2y": -7.97,
      "ret3y": -2.7
    },
    {
      "code": "970195",
      "name": "兴证资管金麒麟3个月(FOF)C",
      "type": "XZZGJQL3GYFOFC",
      "nav": 0.9338,
      "ret1w": -0.9,
      "ret1m": -1.44,
      "ret3m": 2.33,
      "ret6m": -21.61,
      "ret1y": -30.87,
      "ret2y": -16.54,
      "ret3y": 6.32
    },
    {
      "code": "970194",
      "name": "兴证资管金麒麟3个月(FOF)A",
      "type": "XZZGJQL3GYFOFA",
      "nav": 0.9375,
      "ret1w": -0.9,
      "ret1m": -1.43,
      "ret3m": 2.36,
      "ret6m": -21.46,
      "ret1y": -30.63,
      "ret2y": -16.32,
      "ret3y": 6.04
    },
    {
      "code": "952313",
      "name": "国泰海通君得益三个月持有混合(FOF)C",
      "type": "GTHTJDYSGYCYHHFOFC",
      "nav": 1.2014,
      "ret1w": 0.23,
      "ret1m": -0.54,
      "ret3m": 2.1,
      "ret6m": -13.17,
      "ret1y": -25.86,
      "ret2y": -13.57,
      "ret3y": 5.02
    },
    {
      "code": "952013",
      "name": "国泰海通君得益三个月持有混合(FOF)A",
      "type": "GTHTJDYSGYCYHHFOFA",
      "nav": 1.2304,
      "ret1w": 0.22,
      "ret1m": -0.53,
      "ret3m": 2.13,
      "ret6m": -13.08,
      "ret1y": -25.71,
      "ret2y": -13.22,
      "ret3y": 5.87
    },
    {
      "code": "890008",
      "name": "长江智选3个月持有混合(FOF)A",
      "type": "CJZX3GYCYHHFOFA",
      "nav": 1.6636,
      "ret1w": 3.37,
      "ret1m": -3.86,
      "ret3m": 6.89,
      "ret6m": -16.44,
      "ret1y": -35.84,
      "ret2y": -13.71,
      "ret3y": 15.28
    },
    {
      "code": "881011",
      "name": "招商资管睿丰三个月持有期债券C",
      "type": "ZSZGRFSGYCYQZQC",
      "nav": 1.1491,
      "ret1w": -0.17,
      "ret1m": -0.17,
      "ret3m": 0.1,
      "ret6m": -1.14,
      "ret1y": -1.63,
      "ret2y": -0.27,
      "ret3y": 3.19
    },
    {
      "code": "881010",
      "name": "招商资管睿丰三个月持有期债券A",
      "type": "ZSZGRFSGYCYQZQA",
      "nav": 1.1699,
      "ret1w": -0.17,
      "ret1m": -0.16,
      "ret3m": 0.12,
      "ret6m": -1.06,
      "ret1y": -1.47,
      "ret2y": 0.04,
      "ret3y": 3.82
    },
    {
      "code": "880002",
      "name": "招商资管招朝鑫中短债债券A",
      "type": "ZSZGZCXZDZZQA",
      "nav": 1.0891,
      "ret1w": -0.01,
      "ret1m": 0.0,
      "ret3m": 0.12,
      "ret6m": 0.27,
      "ret1y": 0.74,
      "ret2y": 1.74,
      "ret3y": 2.92
    },
    {
      "code": "750003",
      "name": "安信目标收益债券C",
      "type": "AXMBSYZQC",
      "nav": 1.4112,
      "ret1w": 0.01,
      "ret1m": 0.06,
      "ret3m": 0.15,
      "ret6m": 0.1,
      "ret1y": 0.2,
      "ret2y": 0.51,
      "ret3y": 2.81
    },
    {
      "code": "750002",
      "name": "安信目标收益债券A",
      "type": "AXMBSYZQA",
      "nav": 1.4653,
      "ret1w": 0.01,
      "ret1m": 0.07,
      "ret3m": 0.18,
      "ret6m": 0.2,
      "ret1y": 0.4,
      "ret2y": 0.91,
      "ret3y": 3.64
    },
    {
      "code": "720003",
      "name": "财通收益增强债券A",
      "type": "CTSYZQZQA",
      "nav": 1.7256,
      "ret1w": -1.8,
      "ret1m": -4.8,
      "ret3m": -0.75,
      "ret6m": -17.81,
      "ret1y": -23.11,
      "ret2y": -2.91,
      "ret3y": 20.09
    },
    {
      "code": "720002",
      "name": "财通可转债债券A",
      "type": "CTKZZZQA",
      "nav": 0.9045,
      "ret1w": -2.48,
      "ret1m": -5.84,
      "ret3m": -0.48,
      "ret6m": -24.52,
      "ret1y": -29.21,
      "ret2y": -21.57,
      "ret3y": -6.16
    }
  ],
  "fundHistories": {
    "671030": [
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
      }
    ],
    "580008": [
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
      }
    ],
    "540010": [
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
      }
    ],
    "540009": [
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
      }
    ],
    "540008": [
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
      }
    ],
    "540007": [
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
      }
    ],
    "540006": [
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
      }
    ],
    "519975": [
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
      }
    ],
    "519965": [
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
      }
    ],
    "519935": [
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
      }
    ],
    "519714": [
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
      }
    ],
    "519673": [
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
      }
    ],
    "519606": [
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
      }
    ],
    "519193": [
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
      }
    ],
    "501219": [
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
      }
    ],
    "501201": [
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
      }
    ],
    "450009": [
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
      }
    ],
    "399011": [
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
      }
    ],
    "376510": [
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
      }
    ],
    "360001": [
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
      }
    ],
    "970185": [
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
      }
    ],
    "970184": [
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
      }
    ],
    "970121": [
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
      }
    ],
    "970119": [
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
      }
    ],
    "970069": [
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
      }
    ],
    "970067": [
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
      }
    ],
    "959991": [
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
      }
    ],
    "952099": [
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
      }
    ],
    "952035": [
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
      }
    ],
    "952004": [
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
      }
    ],
    "881007": [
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
      }
    ],
    "880007": [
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
      }
    ],
    "770001": [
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
      }
    ],
    "762001": [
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
      }
    ],
    "750005": [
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
      }
    ],
    "750001": [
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
      }
    ],
    "740001": [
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
      }
    ],
    "730002": [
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
      }
    ],
    "730001": [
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
      }
    ],
    "720001": [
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
      }
    ]
  },
  "fundPremium": [
    {
      "code": "671030",
      "name": "西部利得事件驱动股票A",
      "type": "股票型",
      "discount": 0.0,
      "nav": 3.9928,
      "price": 3.9928,
      "signal": "正常"
    },
    {
      "code": "580008",
      "name": "东吴新产业精选股票A",
      "type": "股票型",
      "discount": 0.51,
      "nav": 2.0576,
      "price": 2.0576,
      "signal": "正常"
    },
    {
      "code": "540010",
      "name": "汇丰晋信科技先锋股票",
      "type": "股票型",
      "discount": 0.95,
      "nav": 2.8402,
      "price": 2.8402,
      "signal": "正常"
    },
    {
      "code": "540009",
      "name": "汇丰晋信消费红利股票",
      "type": "股票型",
      "discount": 0.01,
      "nav": 0.8026,
      "price": 0.8026,
      "signal": "正常"
    },
    {
      "code": "540008",
      "name": "汇丰晋信低碳先锋股票A",
      "type": "股票型",
      "discount": 0.09,
      "nav": 1.7399,
      "price": 1.7399,
      "signal": "正常"
    },
    {
      "code": "540007",
      "name": "汇丰晋信中小盘股票",
      "type": "股票型",
      "discount": 0.17,
      "nav": 2.3869,
      "price": 2.3869,
      "signal": "正常"
    },
    {
      "code": "540006",
      "name": "汇丰晋信大盘股票A",
      "type": "股票型",
      "discount": -0.01,
      "nav": 5.2709,
      "price": 5.2709,
      "signal": "正常"
    },
    {
      "code": "519975",
      "name": "长信量化中小盘股票A",
      "type": "股票型",
      "discount": 0.07,
      "nav": 1.633,
      "price": 1.633,
      "signal": "正常"
    },
    {
      "code": "519965",
      "name": "长信量化多策略股票A",
      "type": "股票型",
      "discount": 0.19,
      "nav": 1.0695,
      "price": 1.0695,
      "signal": "正常"
    },
    {
      "code": "519935",
      "name": "长信创新驱动股票A",
      "type": "股票型",
      "discount": 0.18,
      "nav": 2.408,
      "price": 2.408,
      "signal": "正常"
    },
    {
      "code": "519714",
      "name": "交银消费新驱动股票A",
      "type": "股票型",
      "discount": -0.01,
      "nav": 1.221,
      "price": 1.221,
      "signal": "正常"
    },
    {
      "code": "519673",
      "name": "银河康乐股票A",
      "type": "股票型",
      "discount": 0.05,
      "nav": 2.098,
      "price": 2.098,
      "signal": "正常"
    },
    {
      "code": "519606",
      "name": "国泰金鑫股票A",
      "type": "股票型",
      "discount": 0.58,
      "nav": 1.1844,
      "price": 1.1844,
      "signal": "正常"
    },
    {
      "code": "519193",
      "name": "万家消费成长A",
      "type": "股票型",
      "discount": 0.01,
      "nav": 1.9213,
      "price": 1.9213,
      "signal": "正常"
    },
    {
      "code": "501219",
      "name": "华夏智胜先锋股票(LOF)A",
      "type": "股票型",
      "discount": 0.17,
      "nav": 1.3634,
      "price": 1.3634,
      "signal": "正常"
    },
    {
      "code": "501201",
      "name": "红土创新科技创新股票(LOF)A",
      "type": "股票型",
      "discount": 0.56,
      "nav": 1.256,
      "price": 1.256,
      "signal": "正常"
    },
    {
      "code": "450009",
      "name": "国富中小盘股票A",
      "type": "股票型",
      "discount": -0.03,
      "nav": 2.6502,
      "price": 2.6502,
      "signal": "正常"
    },
    {
      "code": "399011",
      "name": "中海医疗保健主题股票A",
      "type": "股票型",
      "discount": 0.12,
      "nav": 0.883,
      "price": 0.883,
      "signal": "正常"
    },
    {
      "code": "376510",
      "name": "摩根大盘蓝筹股票A",
      "type": "股票型",
      "discount": -0.07,
      "nav": 2.5362,
      "price": 2.5362,
      "signal": "正常"
    },
    {
      "code": "360001",
      "name": "光大量化股票A",
      "type": "股票型",
      "discount": 0.15,
      "nav": 1.1491,
      "price": 1.1491,
      "signal": "正常"
    }
  ],
  "fundRiskMetrics": [
    {
      "code": "671030",
      "name": "西部利得事件驱动股票A",
      "type": "股票型",
      "maxDrawdown": 0.04,
      "sharpe": -4.22,
      "calmar": -4.22
    },
    {
      "code": "580008",
      "name": "东吴新产业精选股票A",
      "type": "股票型",
      "maxDrawdown": 15.35,
      "sharpe": -3.49,
      "calmar": -3.49
    },
    {
      "code": "540010",
      "name": "汇丰晋信科技先锋股票",
      "type": "股票型",
      "maxDrawdown": 28.41,
      "sharpe": -2.52,
      "calmar": -2.52
    },
    {
      "code": "540009",
      "name": "汇丰晋信消费红利股票",
      "type": "股票型",
      "maxDrawdown": 0.41,
      "sharpe": 4.74,
      "calmar": 4.74
    },
    {
      "code": "540008",
      "name": "汇丰晋信低碳先锋股票A",
      "type": "股票型",
      "maxDrawdown": 2.71,
      "sharpe": -3.85,
      "calmar": -3.85
    },
    {
      "code": "540007",
      "name": "汇丰晋信中小盘股票",
      "type": "股票型",
      "maxDrawdown": 4.98,
      "sharpe": -2.06,
      "calmar": -2.06
    },
    {
      "code": "540006",
      "name": "汇丰晋信大盘股票A",
      "type": "股票型",
      "maxDrawdown": 0.43,
      "sharpe": 0.63,
      "calmar": 0.63
    },
    {
      "code": "519975",
      "name": "长信量化中小盘股票A",
      "type": "股票型",
      "maxDrawdown": 2.0,
      "sharpe": -4.15,
      "calmar": -4.15
    },
    {
      "code": "519965",
      "name": "长信量化多策略股票A",
      "type": "股票型",
      "maxDrawdown": 5.64,
      "sharpe": -3.35,
      "calmar": -3.35
    },
    {
      "code": "519935",
      "name": "长信创新驱动股票A",
      "type": "股票型",
      "maxDrawdown": 5.46,
      "sharpe": -5.06,
      "calmar": -5.06
    },
    {
      "code": "519714",
      "name": "交银消费新驱动股票A",
      "type": "股票型",
      "maxDrawdown": 0.38,
      "sharpe": 4.12,
      "calmar": 4.12
    },
    {
      "code": "519673",
      "name": "银河康乐股票A",
      "type": "股票型",
      "maxDrawdown": 1.41,
      "sharpe": -1.16,
      "calmar": -1.16
    },
    {
      "code": "519606",
      "name": "国泰金鑫股票A",
      "type": "股票型",
      "maxDrawdown": 17.45,
      "sharpe": -3.3,
      "calmar": -3.3
    },
    {
      "code": "519193",
      "name": "万家消费成长A",
      "type": "股票型",
      "maxDrawdown": 0.43,
      "sharpe": 0.54,
      "calmar": 0.54
    },
    {
      "code": "501219",
      "name": "华夏智胜先锋股票(LOF)A",
      "type": "股票型",
      "maxDrawdown": 5.08,
      "sharpe": -3.09,
      "calmar": -3.09
    },
    {
      "code": "501201",
      "name": "红土创新科技创新股票(LOF)A",
      "type": "股票型",
      "maxDrawdown": 16.89,
      "sharpe": -4.0,
      "calmar": -4.0
    },
    {
      "code": "450009",
      "name": "国富中小盘股票A",
      "type": "股票型",
      "maxDrawdown": 0.75,
      "sharpe": 2.02,
      "calmar": 2.02
    },
    {
      "code": "399011",
      "name": "中海医疗保健主题股票A",
      "type": "股票型",
      "maxDrawdown": 3.48,
      "sharpe": -0.81,
      "calmar": -0.81
    },
    {
      "code": "376510",
      "name": "摩根大盘蓝筹股票A",
      "type": "股票型",
      "maxDrawdown": 2.1,
      "sharpe": 2.54,
      "calmar": 2.54
    },
    {
      "code": "360001",
      "name": "光大量化股票A",
      "type": "股票型",
      "maxDrawdown": 4.44,
      "sharpe": -1.5,
      "calmar": -1.5
    }
  ],
  "news": [
    {
      "title": "12月25日，2026莆田鞋业交易博览会暨莆田市鞋服产业“四链”融合对接活动在莆田启幕。主会场上，从国家级特色产业集群的荣誉加冕，到新书《莆田鞋给世界一个惊喜》为区域品牌发声；从数字化PT1958平台搭建供需对接的桥梁，到项目签约锚定产学研、产融协同的长远布局，一场活动不仅让外界看到了莆田雄厚的产业基础，更展现了“中国鞋都”推动产业链、创新链、资金链、人才链融通耦合的深刻变革。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "23:48",
      "impact": "neutral"
    },
    {
      "title": "21世纪经济报道记者崔文静中国制造的下一程靠什么？21世纪经济研究院与中国银河证券研究院联合推出的《韧性与跃迁·新兴支柱产业“关键一跃”——“中国龙”企业研究报告（2026）》，用八个专题拆解了新兴支柱产业与未来产业在全球竞争中的位置。进入“十五五”，比拼的已不只是某一款产品、某一个环节，而是产业体系、技术能力和价值创造的整体实力。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "23:10",
      "impact": "neutral"
    },
    {
      "title": "今天清晨，杭德市域铁路开启三天免费试乘。8点刚过，德清春晖公园站站厅已热闹起来，乘客核验券证、依次进闸；杭州文三路站换乘指示牌换成了“往德清高铁站方向”，10号线逸盛路站试乘候车区排起长队。试乘券券面一边是新市古镇，一边是拱宸桥，进站撕下副联，出站凭票根通行。12月30日，这条线路将正式开通试运营，与杭州地铁10号线贯通。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "22:52",
      "impact": "neutral"
    },
    {
      "title": "★宏观动态★工信部：推动人工智能终端消费应用，培育银发产品、超高清、虚拟现实等消费增长点12月25日至26日，全国工业和信息化工作会议在京召开。会议强调，2027年，要全力保持工业经济平稳增长。发挥重点地区重点行业带动作用。实施“人工智能+三品”专项行动，推动人工智能终端消费应用，培育银发产品、超高清、虚拟现实等消费增长点。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "22:44",
      "impact": "neutral"
    },
    {
      "title": "南方财经记者陈梦璇年底大促的订单洪峰里，对比往年，中顺洁柔的供应链运转更从容了。从销售订单分解、智能选仓发货，到包材测算、安全库存预警、生产排产优化，一整套传统供应链流程链路，由基于WorkBuddy搭建的智能模型统筹给出最优解。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "22:31",
      "impact": "neutral"
    },
    {
      "title": "12月26日，“个人所得税”App更新2.3.8版，更名为“个人税费”App。在官方日志中并未提供更多细节，只提及“优化部分功能的用户体验”。App官方介绍中写道：个人税费App（原个人所得税App）由国家税务总局主办，是为贯彻落实党中央、国务院提出的个人所得税综合与分类相结合的税制改革要求，保障全国自然人纳税人及时享受税改红利而推出的一款移动办税工具。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "22:28",
      "impact": "neutral"
    },
    {
      "title": "2026年“蔡甸莲藕”产业链北京专场推介会近日在北京举行，北京、武汉两地有关机构和企业签署6份合作协议，合作内容涉及品种溯源、渠道拓展和产销合作。与一般产品推介不同，此次推介会讨论的重点并不只是“把藕卖到哪里”，还包括一根藕如何被识别、如何稳定供应、如何减少流通损耗，以及区域品牌如何转化为消费者能够感知的品质。对蔡甸莲藕而言，这些问题直接关系到产业能否从产地优势转化为市场优势。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "21:54",
      "impact": "neutral"
    },
    {
      "title": "文汇报记者从中国国家铁路集团有限公司（以下简称“国铁集团”）获悉，衡水至黄骅港高速铁路（以下简称衡港高铁）将于12月28日开通运营，衡水北站至黄骅港站最快1小时41分钟可达，将为京津冀协同发展注入新动能。衡港高铁起自石家庄至济南高铁杜家村线路所，途经河北省衡水市桃城区、武邑县、阜城县，沧州市泊头市、沧县、新华区、黄骅市，终至黄骅港站，正线全长224公里，设计时速250公里。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "21:50",
      "impact": "neutral"
    },
    {
      "title": "记者近日从北京市委金融办获悉，为进一步加强国家金融管理中心功能服务保障，推动金融更好服务首都经济社会发展，《北京市“十五五”时期金融业发展规划》（以下简称《规划》）正式印发，聚焦构建“高精尖”经济结构、建设具有北京特色的现代化产业体系，着力提升金融服务能力与水平。《规划》立足北京金融业发展实际，聚焦八个方面系统部署了“十五五”时期北京金融业发展的30项重点任务。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "21:43",
      "impact": "neutral"
    },
    {
      "title": "中经记者路炳阳北京报道2026年9月15日，工人正在瑞梅铁路（江西段）武阳制梁场工作。路炳阳/摄影前11个月全国铁路完成固定资产投资7550亿元，同比增长0.2%，创历史同期新高。中国国家铁路集团有限公司（以下简称“国铁集团”）12月19日发布上述消息。虽然铁路固定资产投资都是增长的，但自2026年1月以来，投资增幅呈不断收窄态势，且进入下半年以来收窄幅度不断加快。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "21:36",
      "impact": "neutral"
    }
  ],
  "sentimentIndex": {
    "score": 45,
    "label": "中性",
    "upDownRatio": "1,814/2,092",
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
