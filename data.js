// 基金分析工作台 - 数据层
// 数据源: 腾讯行情 + 东方财富公开API
// 自动生成于 2026-12-11 03:14:25
// 交易日数据, 仅供参考
window.fundData = {
  "updateTime": "2026-12-11 03:14 · 收市",
  "marketStatus": "closed",
  "dataSource": "腾讯行情 + 东方财富",
  "tradingDate": "2026-12-11",
  "indices": [
    {
      "name": "上证指数",
      "code": "000001",
      "value": 3609.55,
      "change": -43.16,
      "changePct": "-1.18%",
      "high": 3616.85,
      "low": 3604.43,
      "volume": 289904849.0,
      "amount": 431809000000.0
    },
    {
      "name": "深证成指",
      "code": "399001",
      "value": 10554.93,
      "change": -240.17,
      "changePct": "-2.22%",
      "high": 10596.87,
      "low": 10530.46,
      "volume": 353639403.0,
      "amount": 477847060000.0
    },
    {
      "name": "创业板指",
      "code": "399006",
      "value": 2274.03,
      "change": -65.28,
      "changePct": "-2.79%",
      "high": 2281.32,
      "low": 2262.48,
      "volume": 92688118.0,
      "amount": 206871410000.0
    },
    {
      "name": "科创50",
      "code": "000688",
      "value": 1329.23,
      "change": -57.91,
      "changePct": "-4.17%",
      "high": 1353.39,
      "low": 1327.82,
      "volume": 7027492.0,
      "amount": 63626630000.0
    },
    {
      "name": "沪深300",
      "code": "000300",
      "value": 3958.94,
      "change": -58.01,
      "changePct": "-1.44%",
      "high": 3976.23,
      "low": 3952.37,
      "volume": 102627780.0,
      "amount": 227120560000.0
    },
    {
      "name": "中证500",
      "code": "000905",
      "value": 6418.87,
      "change": -142.58,
      "changePct": "-2.17%",
      "high": 6455.99,
      "low": 6405.75,
      "volume": 92491621.0,
      "amount": 167368080000.0
    }
  ],
  "marketKPIs": {
    "totalAmount": {
      "val": "1.57万亿",
      "label": "成交额",
      "rawAmount": 1574642740000.0,
      "change": ""
    },
    "upDown": {
      "val": "1,137/2,431",
      "label": "涨/跌家数",
      "rawUp": 1137,
      "rawDown": 2431,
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
    "totalInflow": 2.11,
    "totalOutflow": 0,
    "netFlow": 2.11,
    "netFlowTrend": [
      0.42,
      0.84,
      1.27,
      1.69,
      2.11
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
      "inflow": 1.48,
      "pct": 0.33
    },
    {
      "name": "煤炭",
      "inflow": 1.09,
      "pct": 0.34
    },
    {
      "name": "家电",
      "inflow": 0.09,
      "pct": 0.28
    },
    {
      "name": "基建",
      "inflow": -0.01,
      "pct": -0.42
    },
    {
      "name": "钢铁",
      "inflow": -0.06,
      "pct": -0.79
    },
    {
      "name": "食品",
      "inflow": -0.07,
      "pct": -0.71
    },
    {
      "name": "新能源",
      "inflow": -0.08,
      "pct": -1.74
    },
    {
      "name": "游戏",
      "inflow": -0.1,
      "pct": -1.2
    },
    {
      "name": "农业",
      "inflow": -0.11,
      "pct": -0.41
    },
    {
      "name": "新能源车",
      "inflow": -0.12,
      "pct": -1.24
    },
    {
      "name": "光伏",
      "inflow": -0.19,
      "pct": -2.3
    },
    {
      "name": "地产",
      "inflow": -0.23,
      "pct": -1.74
    },
    {
      "name": "传媒",
      "inflow": -0.29,
      "pct": -1.84
    },
    {
      "name": "军工",
      "inflow": -0.29,
      "pct": -2.47
    },
    {
      "name": "医药",
      "inflow": -0.38,
      "pct": -0.52
    },
    {
      "name": "医疗",
      "inflow": -0.53,
      "pct": -0.3
    },
    {
      "name": "有色",
      "inflow": -0.55,
      "pct": -3.05
    },
    {
      "name": "创新药",
      "inflow": -0.66,
      "pct": -1.38
    },
    {
      "name": "券商",
      "inflow": -0.77,
      "pct": -1.29
    },
    {
      "name": "白酒",
      "inflow": -1.69,
      "pct": -1.24
    }
  ],
  "sectors": [
    {
      "name": "煤炭",
      "code": "515220",
      "price": 1.178,
      "changePct": 0.34,
      "change": 0.004,
      "turnover": 3.64
    },
    {
      "name": "银行",
      "code": "512800",
      "price": 0.904,
      "changePct": 0.33,
      "change": 0.003,
      "turnover": 4.93
    },
    {
      "name": "家电",
      "code": "159996",
      "price": 1.425,
      "changePct": 0.28,
      "change": 0.004,
      "turnover": 0.29
    },
    {
      "name": "医疗",
      "code": "512170",
      "price": 0.337,
      "changePct": -0.3,
      "change": -0.001,
      "turnover": 1.75
    },
    {
      "name": "农业",
      "code": "159825",
      "price": 0.727,
      "changePct": -0.41,
      "change": -0.003,
      "turnover": 0.36
    },
    {
      "name": "基建",
      "code": "516950",
      "price": 0.949,
      "changePct": -0.42,
      "change": -0.004,
      "turnover": 0.02
    },
    {
      "name": "医药",
      "code": "512010",
      "price": 0.386,
      "changePct": -0.52,
      "change": -0.002,
      "turnover": 1.25
    },
    {
      "name": "食品",
      "code": "515710",
      "price": 0.556,
      "changePct": -0.71,
      "change": -0.004,
      "turnover": 0.23
    },
    {
      "name": "钢铁",
      "code": "515210",
      "price": 1.002,
      "changePct": -0.79,
      "change": -0.008,
      "turnover": 0.2
    },
    {
      "name": "游戏",
      "code": "516010",
      "price": 0.908,
      "changePct": -1.2,
      "change": -0.011,
      "turnover": 0.34
    },
    {
      "name": "白酒",
      "code": "512690",
      "price": 0.479,
      "changePct": -1.24,
      "change": -0.006,
      "turnover": 5.64
    },
    {
      "name": "新能源车",
      "code": "515030",
      "price": 1.195,
      "changePct": -1.24,
      "change": -0.015,
      "turnover": 0.4
    },
    {
      "name": "券商",
      "code": "512000",
      "price": 0.46,
      "changePct": -1.29,
      "change": -0.006,
      "turnover": 2.58
    },
    {
      "name": "创新药",
      "code": "159992",
      "price": 0.787,
      "changePct": -1.38,
      "change": -0.011,
      "turnover": 2.2
    },
    {
      "name": "新能源",
      "code": "516160",
      "price": 1.802,
      "changePct": -1.74,
      "change": -0.032,
      "turnover": 0.26
    },
    {
      "name": "地产",
      "code": "512200",
      "price": 1.07,
      "changePct": -1.74,
      "change": -0.019,
      "turnover": 0.76
    },
    {
      "name": "传媒",
      "code": "512980",
      "price": 0.746,
      "changePct": -1.84,
      "change": -0.014,
      "turnover": 0.98
    },
    {
      "name": "光伏",
      "code": "515790",
      "price": 0.637,
      "changePct": -2.3,
      "change": -0.015,
      "turnover": 0.64
    },
    {
      "name": "军工",
      "code": "512660",
      "price": 0.946,
      "changePct": -2.47,
      "change": -0.024,
      "turnover": 0.97
    },
    {
      "name": "有色",
      "code": "512400",
      "price": 1.302,
      "changePct": -3.05,
      "change": -0.041,
      "turnover": 1.84
    },
    {
      "name": "通信",
      "code": "515880",
      "price": 0.393,
      "changePct": -3.91,
      "change": -0.016,
      "turnover": 10.79
    },
    {
      "name": "计算机",
      "code": "512720",
      "price": 0.981,
      "changePct": -4.01,
      "change": -0.041,
      "turnover": 0.09
    },
    {
      "name": "人工智能",
      "code": "515980",
      "price": 0.76,
      "changePct": -4.16,
      "change": -0.033,
      "turnover": 1.63
    },
    {
      "name": "云计算",
      "code": "516510",
      "price": 1.381,
      "changePct": -4.36,
      "change": -0.063,
      "turnover": 0.58
    },
    {
      "name": "电子",
      "code": "515260",
      "price": 0.605,
      "changePct": -4.57,
      "change": -0.029,
      "turnover": 0.26
    },
    {
      "name": "5G",
      "code": "515050",
      "price": 0.604,
      "changePct": -4.58,
      "change": -0.029,
      "turnover": 3.69
    },
    {
      "name": "半导体",
      "code": "512480",
      "price": 0.794,
      "changePct": -4.91,
      "change": -0.041,
      "turnover": 7.61
    },
    {
      "name": "芯片",
      "code": "159995",
      "price": 0.866,
      "changePct": -4.94,
      "change": -0.045,
      "turnover": 4.0
    }
  ],
  "etfFlow": [
    {
      "name": "新能源ETF",
      "code": "516160",
      "price": 1.802,
      "changePct": -1.74,
      "amount": 0.26,
      "netFlow": -0.06
    },
    {
      "name": "医药ETF",
      "code": "512010",
      "price": 0.386,
      "changePct": -0.52,
      "amount": 1.25,
      "netFlow": -0.31
    },
    {
      "name": "券商ETF",
      "code": "512000",
      "price": 0.46,
      "changePct": -1.29,
      "amount": 2.58,
      "netFlow": -0.64
    },
    {
      "name": "沪深300ETF",
      "code": "159919",
      "price": 4.216,
      "changePct": -1.45,
      "amount": 3.05,
      "netFlow": -0.76
    },
    {
      "name": "沪深300ETF",
      "code": "510310",
      "price": 3.926,
      "changePct": -1.33,
      "amount": 4.44,
      "netFlow": -1.11
    },
    {
      "name": "半导体ETF",
      "code": "512480",
      "price": 0.794,
      "changePct": -4.91,
      "amount": 7.61,
      "netFlow": -1.9
    },
    {
      "name": "上证50ETF",
      "code": "510050",
      "price": 2.856,
      "changePct": -1.24,
      "amount": 11.79,
      "netFlow": -2.95
    },
    {
      "name": "中证500ETF",
      "code": "510500",
      "price": 6.456,
      "changePct": -2.18,
      "amount": 14.95,
      "netFlow": -3.74
    },
    {
      "name": "沪深300ETF",
      "code": "510300",
      "price": 4.038,
      "changePct": -1.34,
      "amount": 22.58,
      "netFlow": -5.64
    },
    {
      "name": "科创50ETF",
      "code": "588000",
      "price": 1.412,
      "changePct": -3.95,
      "amount": 58.02,
      "netFlow": -14.51
    }
  ],
  "nationalTeamETF": [
    {
      "name": "华泰柏瑞沪深300ETF",
      "code": "510300",
      "price": 4.038,
      "changePct": -1.34,
      "amount": 22.58,
      "share": "--",
      "shareChange": "--",
      "status": "正常"
    },
    {
      "name": "华夏上证50ETF",
      "code": "510050",
      "price": 2.856,
      "changePct": -1.24,
      "amount": 11.79,
      "share": "--",
      "shareChange": "--",
      "status": "正常"
    },
    {
      "name": "南方中证500ETF",
      "code": "510500",
      "price": 6.456,
      "changePct": -2.18,
      "amount": 14.95,
      "share": "--",
      "shareChange": "--",
      "status": "正常"
    },
    {
      "name": "嘉实沪深300ETF",
      "code": "159919",
      "price": 4.216,
      "changePct": -1.45,
      "amount": 3.05,
      "share": "--",
      "shareChange": "--",
      "status": "正常"
    },
    {
      "name": "易方达沪深300ETF",
      "code": "510310",
      "price": 3.926,
      "changePct": -1.33,
      "amount": 4.44,
      "share": "--",
      "shareChange": "--",
      "status": "正常"
    }
  ],
  "sectorCrowding": [
    {
      "name": "煤炭",
      "turnover": 3.64,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "银行",
      "turnover": 4.93,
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
      "name": "医疗",
      "turnover": 1.75,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "农业",
      "turnover": 0.36,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "基建",
      "turnover": 0.02,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "医药",
      "turnover": 1.25,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "食品",
      "turnover": 0.23,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "钢铁",
      "turnover": 0.2,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "游戏",
      "turnover": 0.34,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "白酒",
      "turnover": 5.64,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "新能源车",
      "turnover": 0.4,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "券商",
      "turnover": 2.58,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "创新药",
      "turnover": 2.2,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "新能源",
      "turnover": 0.26,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "地产",
      "turnover": 0.76,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "传媒",
      "turnover": 0.98,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "光伏",
      "turnover": 0.64,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "军工",
      "turnover": 0.97,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "有色",
      "turnover": 1.84,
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
      "nav": 3.9872,
      "ret1w": 0.39,
      "ret1m": 1.19,
      "ret3m": -3.99,
      "ret6m": -12.14,
      "ret1y": -17.51,
      "ret2y": 1.25,
      "ret3y": 61.36
    },
    {
      "code": "580008",
      "name": "东吴新产业精选股票A",
      "type": "股票型",
      "nav": 2.7169,
      "ret1w": 0.85,
      "ret1m": -5.61,
      "ret3m": -1.91,
      "ret6m": -34.98,
      "ret1y": -43.89,
      "ret2y": -30.81,
      "ret3y": -1.17
    },
    {
      "code": "540010",
      "name": "汇丰晋信科技先锋股票",
      "type": "股票型",
      "nav": 3.4084,
      "ret1w": 2.01,
      "ret1m": -8.94,
      "ret3m": 5.25,
      "ret6m": -42.67,
      "ret1y": -41.11,
      "ret2y": -7.22,
      "ret3y": 73.0
    },
    {
      "code": "540009",
      "name": "汇丰晋信消费红利股票",
      "type": "股票型",
      "nav": 0.8098,
      "ret1w": 2.04,
      "ret1m": 5.33,
      "ret3m": 5.25,
      "ret6m": 15.01,
      "ret1y": 20.47,
      "ret2y": 3.11,
      "ret3y": 7.27
    },
    {
      "code": "540008",
      "name": "汇丰晋信低碳先锋股票A",
      "type": "股票型",
      "nav": 1.7757,
      "ret1w": 0.83,
      "ret1m": -1.89,
      "ret3m": -13.75,
      "ret6m": -12.11,
      "ret1y": -27.76,
      "ret2y": -33.05,
      "ret3y": -29.18
    },
    {
      "code": "540007",
      "name": "汇丰晋信中小盘股票",
      "type": "股票型",
      "nav": 2.4618,
      "ret1w": 0.89,
      "ret1m": 1.08,
      "ret3m": -9.19,
      "ret6m": -10.33,
      "ret1y": -14.78,
      "ret2y": -28.63,
      "ret3y": -2.4
    },
    {
      "code": "540006",
      "name": "汇丰晋信大盘股票A",
      "type": "股票型",
      "nav": 5.2359,
      "ret1w": 1.09,
      "ret1m": -0.41,
      "ret3m": -3.02,
      "ret6m": -4.3,
      "ret1y": -2.3,
      "ret2y": -1.24,
      "ret3y": 25.27
    },
    {
      "code": "519975",
      "name": "长信量化中小盘股票A",
      "type": "股票型",
      "nav": 1.633,
      "ret1w": 1.37,
      "ret1m": -2.1,
      "ret3m": -3.26,
      "ret6m": -13.73,
      "ret1y": -17.65,
      "ret2y": -9.63,
      "ret3y": 19.99
    },
    {
      "code": "519965",
      "name": "长信量化多策略股票A",
      "type": "股票型",
      "nav": 1.1156,
      "ret1w": 0.99,
      "ret1m": -2.9,
      "ret3m": -1.4,
      "ret6m": -16.22,
      "ret1y": -18.09,
      "ret2y": -11.12,
      "ret3y": 5.29
    },
    {
      "code": "519935",
      "name": "长信创新驱动股票A",
      "type": "股票型",
      "nav": 2.467,
      "ret1w": 0.57,
      "ret1m": -3.71,
      "ret3m": -4.34,
      "ret6m": -25.87,
      "ret1y": -27.78,
      "ret2y": 4.22,
      "ret3y": 98.63
    },
    {
      "code": "519714",
      "name": "交银消费新驱动股票A",
      "type": "股票型",
      "nav": 1.231,
      "ret1w": 1.9,
      "ret1m": 4.94,
      "ret3m": 5.67,
      "ret6m": 11.4,
      "ret1y": 17.13,
      "ret2y": 0.33,
      "ret3y": -4.72
    },
    {
      "code": "519673",
      "name": "银河康乐股票A",
      "type": "股票型",
      "nav": 2.117,
      "ret1w": 1.93,
      "ret1m": 0.47,
      "ret3m": -7.51,
      "ret6m": -8.83,
      "ret1y": -4.68,
      "ret2y": -14.6,
      "ret3y": -4.77
    },
    {
      "code": "519606",
      "name": "国泰金鑫股票A",
      "type": "股票型",
      "nav": 1.3835,
      "ret1w": 2.21,
      "ret1m": 0.96,
      "ret3m": 13.45,
      "ret6m": -16.75,
      "ret1y": -48.24,
      "ret2y": -55.75,
      "ret3y": -28.85
    },
    {
      "code": "519193",
      "name": "万家消费成长A",
      "type": "股票型",
      "nav": 1.9499,
      "ret1w": 1.33,
      "ret1m": 3.64,
      "ret3m": 1.15,
      "ret6m": 1.15,
      "ret1y": 7.43,
      "ret2y": -0.91,
      "ret3y": -0.73
    },
    {
      "code": "501219",
      "name": "华夏智胜先锋股票(LOF)A",
      "type": "股票型",
      "nav": 1.4124,
      "ret1w": 1.08,
      "ret1m": -2.77,
      "ret3m": -1.04,
      "ret6m": -14.68,
      "ret1y": -17.35,
      "ret2y": -9.34,
      "ret3y": 16.02
    },
    {
      "code": "501201",
      "name": "红土创新科技创新股票(LOF)A",
      "type": "股票型",
      "nav": 1.4325,
      "ret1w": 0.98,
      "ret1m": -7.17,
      "ret3m": -1.63,
      "ret6m": -39.26,
      "ret1y": -50.19,
      "ret2y": -8.05,
      "ret3y": 37.71
    },
    {
      "code": "450009",
      "name": "国富中小盘股票A",
      "type": "股票型",
      "nav": 2.6432,
      "ret1w": 1.21,
      "ret1m": 2.32,
      "ret3m": 1.48,
      "ret6m": 2.18,
      "ret1y": 2.8,
      "ret2y": 0.16,
      "ret3y": 4.97
    },
    {
      "code": "399011",
      "name": "中海医疗保健主题股票A",
      "type": "股票型",
      "nav": 0.915,
      "ret1w": 0.88,
      "ret1m": -0.11,
      "ret3m": -3.58,
      "ret6m": -6.82,
      "ret1y": 6.89,
      "ret2y": -12.19,
      "ret3y": -17.04
    },
    {
      "code": "376510",
      "name": "摩根大盘蓝筹股票A",
      "type": "股票型",
      "nav": 2.5088,
      "ret1w": 1.03,
      "ret1m": 3.57,
      "ret3m": 4.39,
      "ret6m": 7.24,
      "ret1y": 9.53,
      "ret2y": 6.35,
      "ret3y": 13.98
    },
    {
      "code": "360001",
      "name": "光大量化股票A",
      "type": "股票型",
      "nav": 1.1904,
      "ret1w": 1.09,
      "ret1m": -1.55,
      "ret3m": -1.81,
      "ret6m": -9.92,
      "ret1y": -5.28,
      "ret2y": 0.97,
      "ret3y": 30.11
    },
    {
      "code": "970185",
      "name": "招商资管核心优势混合C",
      "type": "混合型",
      "nav": 0.9786,
      "ret1w": 0.5,
      "ret1m": -2.08,
      "ret3m": 0.36,
      "ret6m": -21.91,
      "ret1y": -27.05,
      "ret2y": -16.28,
      "ret3y": 3.89
    },
    {
      "code": "970184",
      "name": "招商资管核心优势混合A",
      "type": "混合型",
      "nav": 1.0421,
      "ret1w": 0.5,
      "ret1m": -2.08,
      "ret3m": 0.39,
      "ret6m": -21.83,
      "ret1y": -26.91,
      "ret2y": -15.95,
      "ret3y": 4.7
    },
    {
      "code": "970121",
      "name": "兴证资管金麒麟恒睿致远一年持有期混合C",
      "type": "混合型",
      "nav": 1.0281,
      "ret1w": 0.19,
      "ret1m": 0.27,
      "ret3m": -1.86,
      "ret6m": -5.1,
      "ret1y": -7.01,
      "ret2y": -4.68,
      "ret3y": -0.14
    },
    {
      "code": "970119",
      "name": "兴证资管金麒麟恒睿致远一年持有期混合A",
      "type": "混合型",
      "nav": 1.0043,
      "ret1w": 0.19,
      "ret1m": 0.28,
      "ret3m": -1.81,
      "ret6m": -4.95,
      "ret1y": -6.73,
      "ret2y": -4.11,
      "ret3y": 1.07
    },
    {
      "code": "970069",
      "name": "兴证资管金麒麟消费升级混合C",
      "type": "混合型",
      "nav": 0.7117,
      "ret1w": 0.91,
      "ret1m": 2.85,
      "ret3m": -0.39,
      "ret6m": 0.47,
      "ret1y": -2.39,
      "ret2y": -11.1,
      "ret3y": 0.48
    },
    {
      "code": "970067",
      "name": "兴证资管金麒麟消费升级混合A",
      "type": "混合型",
      "nav": 0.7307,
      "ret1w": 0.91,
      "ret1m": 2.86,
      "ret3m": -0.35,
      "ret6m": 0.59,
      "ret1y": -2.13,
      "ret2y": -10.66,
      "ret3y": 1.5
    },
    {
      "code": "959991",
      "name": "兴证资管金麒麟领先优势一年持有期混合A",
      "type": "混合型",
      "nav": 1.9648,
      "ret1w": 0.9,
      "ret1m": -5.05,
      "ret3m": -0.22,
      "ret6m": -31.43,
      "ret1y": -36.77,
      "ret2y": -3.4,
      "ret3y": 70.42
    },
    {
      "code": "952099",
      "name": "国泰海通君得鑫两年持有混合C",
      "type": "混合型",
      "nav": 2.2562,
      "ret1w": 0.71,
      "ret1m": -0.25,
      "ret3m": -6.47,
      "ret6m": -7.82,
      "ret1y": -9.11,
      "ret2y": 4.46,
      "ret3y": 43.6
    },
    {
      "code": "952035",
      "name": "国泰海通君得诚混合",
      "type": "混合型",
      "nav": 0.6858,
      "ret1w": 1.45,
      "ret1m": -0.35,
      "ret3m": -7.21,
      "ret6m": -4.51,
      "ret1y": -14.82,
      "ret2y": -16.02,
      "ret3y": -5.03
    },
    {
      "code": "952004",
      "name": "国泰海通君得明混合A",
      "type": "混合型",
      "nav": 3.7934,
      "ret1w": 0.15,
      "ret1m": -1.71,
      "ret3m": -7.83,
      "ret6m": -5.58,
      "ret1y": -10.86,
      "ret2y": 22.22,
      "ret3y": 80.71
    },
    {
      "code": "881007",
      "name": "招商资管智远成长混合C",
      "type": "混合型",
      "nav": 0.4526,
      "ret1w": 0.29,
      "ret1m": -0.64,
      "ret3m": -0.15,
      "ret6m": -10.66,
      "ret1y": -16.74,
      "ret2y": -2.01,
      "ret3y": 21.15
    },
    {
      "code": "880007",
      "name": "招商资管智远成长混合A",
      "type": "混合型",
      "nav": 0.4618,
      "ret1w": 0.28,
      "ret1m": -0.62,
      "ret3m": -0.11,
      "ret6m": -10.56,
      "ret1y": -16.57,
      "ret2y": -1.6,
      "ret3y": 22.14
    },
    {
      "code": "770001",
      "name": "德邦优化A",
      "type": "混合型",
      "nav": 1.26,
      "ret1w": 0.03,
      "ret1m": 0.0,
      "ret3m": 0.26,
      "ret6m": -2.08,
      "ret1y": -1.05,
      "ret2y": -2.21,
      "ret3y": -0.47
    },
    {
      "code": "762001",
      "name": "国金国鑫发起A",
      "type": "混合型",
      "nav": 1.078,
      "ret1w": 0.73,
      "ret1m": 2.77,
      "ret3m": 1.03,
      "ret6m": -3.64,
      "ret1y": 0.05,
      "ret2y": -7.93,
      "ret3y": 2.64
    },
    {
      "code": "750005",
      "name": "安信平稳增长混合A",
      "type": "混合型",
      "nav": 1.16,
      "ret1w": 0.62,
      "ret1m": -0.33,
      "ret3m": -0.51,
      "ret6m": -15.98,
      "ret1y": -25.32,
      "ret2y": -23.08,
      "ret3y": -19.18
    },
    {
      "code": "750001",
      "name": "安信灵活配置混合A",
      "type": "混合型",
      "nav": 2.6965,
      "ret1w": 0.69,
      "ret1m": -3.36,
      "ret3m": -0.23,
      "ret6m": -11.09,
      "ret1y": -11.82,
      "ret2y": -3.84,
      "ret3y": 23.23
    },
    {
      "code": "740001",
      "name": "长安宏观策略混合A",
      "type": "混合型",
      "nav": 2.205,
      "ret1w": 1.05,
      "ret1m": -4.55,
      "ret3m": 2.61,
      "ret6m": -33.68,
      "ret1y": -46.39,
      "ret2y": -9.22,
      "ret3y": 77.11
    },
    {
      "code": "730002",
      "name": "方正富邦红利精选混合A",
      "type": "混合型",
      "nav": 1.5905,
      "ret1w": 0.22,
      "ret1m": 0.77,
      "ret3m": 1.34,
      "ret6m": 4.0,
      "ret1y": 7.88,
      "ret2y": 8.31,
      "ret3y": 5.13
    },
    {
      "code": "730001",
      "name": "方正富邦创新动力混合A",
      "type": "混合型",
      "nav": 0.5046,
      "ret1w": 0.3,
      "ret1m": -3.85,
      "ret3m": -14.63,
      "ret6m": -18.42,
      "ret1y": -33.23,
      "ret2y": -10.55,
      "ret3y": -18.87
    },
    {
      "code": "720001",
      "name": "财通价值动量混合A",
      "type": "混合型",
      "nav": 8.712,
      "ret1w": 1.56,
      "ret1m": -9.0,
      "ret3m": -1.34,
      "ret6m": -40.4,
      "ret1y": -44.15,
      "ret2y": 5.81,
      "ret3y": 106.01
    },
    {
      "code": "970205",
      "name": "兴证资管金麒麟兴享增利六个月持有期债券C",
      "type": "债券型",
      "nav": 1.0434,
      "ret1w": 0.08,
      "ret1m": -0.24,
      "ret3m": -0.76,
      "ret6m": -2.21,
      "ret1y": -3.1,
      "ret2y": -1.26,
      "ret3y": 1.06
    },
    {
      "code": "970204",
      "name": "兴证资管金麒麟兴享增利六个月持有期债券A",
      "type": "债券型",
      "nav": 1.0913,
      "ret1w": 0.08,
      "ret1m": -0.23,
      "ret3m": -0.74,
      "ret6m": -2.18,
      "ret1y": -3.01,
      "ret2y": -1.05,
      "ret3y": 1.68
    },
    {
      "code": "970182",
      "name": "招商资管招朝鑫中短债债券C",
      "type": "债券型",
      "nav": 1.0685,
      "ret1w": 0.02,
      "ret1m": 0.08,
      "ret3m": 0.07,
      "ret6m": 0.34,
      "ret1y": 0.63,
      "ret2y": 1.58,
      "ret3y": 2.52
    },
    {
      "code": "970170",
      "name": "兴证资管金麒麟悦享添利30天滚动持有债券C",
      "type": "债券型",
      "nav": 1.1029,
      "ret1w": 0.02,
      "ret1m": 0.07,
      "ret3m": 0.03,
      "ret6m": 0.34,
      "ret1y": 0.65,
      "ret2y": 1.55,
      "ret3y": 3.64
    },
    {
      "code": "970168",
      "name": "兴证资管金麒麟悦享添利30天滚动持有债券A",
      "type": "债券型",
      "nav": 1.1129,
      "ret1w": 0.02,
      "ret1m": 0.07,
      "ret3m": 0.04,
      "ret6m": 0.39,
      "ret1y": 0.75,
      "ret2y": 1.75,
      "ret3y": 4.06
    },
    {
      "code": "970166",
      "name": "招商资管增益添彩一个月持有期中短债债券C",
      "type": "债券型",
      "nav": 1.0799,
      "ret1w": 0.02,
      "ret1m": 0.09,
      "ret3m": 0.13,
      "ret6m": 0.34,
      "ret1y": 0.68,
      "ret2y": 1.54,
      "ret3y": 2.37
    },
    {
      "code": "970165",
      "name": "招商资管增益添彩一个月持有期中短债债券A",
      "type": "债券型",
      "nav": 1.0953,
      "ret1w": 0.02,
      "ret1m": 0.1,
      "ret3m": 0.16,
      "ret6m": 0.42,
      "ret1y": 0.83,
      "ret2y": 1.85,
      "ret3y": 3.02
    },
    {
      "code": "952320",
      "name": "国泰海通君得盈债券C",
      "type": "债券型",
      "nav": 1.0018,
      "ret1w": 0.24,
      "ret1m": -0.56,
      "ret3m": -0.81,
      "ret6m": -5.92,
      "ret1y": -7.04,
      "ret2y": -1.25,
      "ret3y": 3.4
    },
    {
      "code": "952024",
      "name": "国泰海通君得盛债券A",
      "type": "债券型",
      "nav": 1.1517,
      "ret1w": 0.37,
      "ret1m": -0.78,
      "ret3m": -1.18,
      "ret6m": -5.6,
      "ret1y": -7.17,
      "ret2y": -3.69,
      "ret3y": -2.02
    },
    {
      "code": "952020",
      "name": "国泰海通君得盈债券A",
      "type": "债券型",
      "nav": 1.0092,
      "ret1w": 0.24,
      "ret1m": -0.55,
      "ret3m": -0.79,
      "ret6m": -5.83,
      "ret1y": -6.86,
      "ret2y": -0.85,
      "ret3y": 4.23
    },
    {
      "code": "952001",
      "name": "国泰海通君得利短债A",
      "type": "债券型",
      "nav": 1.0447,
      "ret1w": 0.01,
      "ret1m": 0.07,
      "ret3m": -0.1,
      "ret6m": 0.21,
      "ret1y": 0.58,
      "ret2y": 1.58,
      "ret3y": 3.21
    },
    {
      "code": "890011",
      "name": "长江聚利债券型A",
      "type": "债券型",
      "nav": 1.0974,
      "ret1w": 0.19,
      "ret1m": -0.4,
      "ret3m": -0.13,
      "ret6m": -6.26,
      "ret1y": -8.63,
      "ret2y": -7.14,
      "ret3y": -1.2
    },
    {
      "code": "890005",
      "name": "长江尊利债券A",
      "type": "债券型",
      "nav": 1.2019,
      "ret1w": 0.1,
      "ret1m": 0.3,
      "ret3m": -0.22,
      "ret6m": -0.92,
      "ret1y": -1.54,
      "ret2y": 0.81,
      "ret3y": 8.74
    },
    {
      "code": "881013",
      "name": "招商资管智远增利债券C",
      "type": "债券型",
      "nav": 1.1192,
      "ret1w": 0.12,
      "ret1m": -0.12,
      "ret3m": -0.21,
      "ret6m": -1.56,
      "ret1y": -2.21,
      "ret2y": 0.62,
      "ret3y": 6.09
    },
    {
      "code": "881012",
      "name": "招商资管智远增利债券A",
      "type": "债券型",
      "nav": 1.1907,
      "ret1w": 0.12,
      "ret1m": -0.1,
      "ret3m": -0.18,
      "ret6m": -1.46,
      "ret1y": -2.02,
      "ret2y": 1.02,
      "ret3y": 6.97
    },
    {
      "code": "539002",
      "name": "建信新兴市场混合(QDII)A",
      "type": "QDII",
      "nav": 1.739,
      "ret1w": 1.99,
      "ret1m": -3.34,
      "ret3m": -4.97,
      "ret6m": -30.05,
      "ret1y": -31.37,
      "ret2y": 19.03,
      "ret3y": 72.01
    },
    {
      "code": "519696",
      "name": "交银环球精选混合(QDII)A",
      "type": "QDII",
      "nav": 2.8088,
      "ret1w": 0.06,
      "ret1m": -1.6,
      "ret3m": -3.02,
      "ret6m": -5.81,
      "ret1y": -2.8,
      "ret2y": 0.49,
      "ret3y": 18.8
    },
    {
      "code": "519601",
      "name": "海富通中国海外混合",
      "type": "QDII",
      "nav": 1.5878,
      "ret1w": 0.09,
      "ret1m": -0.8,
      "ret3m": -4.51,
      "ret6m": -14.4,
      "ret1y": -21.99,
      "ret2y": -10.24,
      "ret3y": 9.98
    },
    {
      "code": "501312",
      "name": "华宝海外科技股票(QDII-LOF)A",
      "type": "QDII",
      "nav": 2.0753,
      "ret1w": 1.29,
      "ret1m": -2.71,
      "ret3m": -6.62,
      "ret6m": -13.0,
      "ret1y": -9.58,
      "ret2y": 0.0,
      "ret3y": 21.43
    },
    {
      "code": "501300",
      "name": "海富通全球收益债券人民币",
      "type": "QDII",
      "nav": 0.925,
      "ret1w": 0.31,
      "ret1m": 0.51,
      "ret3m": -0.23,
      "ret6m": -0.84,
      "ret1y": -1.76,
      "ret2y": -5.03,
      "ret3y": -3.36
    },
    {
      "code": "501226",
      "name": "长城全球新能源车股票发起式(QDII)A",
      "type": "QDII",
      "nav": 2.0987,
      "ret1w": 0.26,
      "ret1m": -2.87,
      "ret3m": -7.49,
      "ret6m": -22.54,
      "ret1y": -25.05,
      "ret2y": 6.11,
      "ret3y": 40.28
    },
    {
      "code": "486002",
      "name": "工银全球精选股票(QDII)",
      "type": "QDII",
      "nav": 4.231,
      "ret1w": -0.17,
      "ret1m": -1.6,
      "ret3m": -3.8,
      "ret6m": -7.72,
      "ret1y": -7.17,
      "ret2y": -5.01,
      "ret3y": 4.88
    },
    {
      "code": "460010",
      "name": "华泰柏瑞亚洲领导企业混合",
      "type": "QDII",
      "nav": 0.759,
      "ret1w": -0.39,
      "ret1m": 0.26,
      "ret3m": -0.78,
      "ret6m": -21.1,
      "ret1y": -14.24,
      "ret2y": -31.81,
      "ret3y": -22.39
    },
    {
      "code": "457001",
      "name": "国富亚洲机会股票(QDII)A",
      "type": "QDII",
      "nav": 2.1277,
      "ret1w": -0.47,
      "ret1m": -3.52,
      "ret3m": -4.4,
      "ret6m": -27.36,
      "ret1y": -30.86,
      "ret2y": 20.01,
      "ret3y": 75.99
    },
    {
      "code": "378546",
      "name": "摩根全球天然资源混合(QDII)A",
      "type": "QDII",
      "nav": 1.4521,
      "ret1w": 0.91,
      "ret1m": 0.92,
      "ret3m": -3.38,
      "ret6m": -12.27,
      "ret1y": -0.26,
      "ret2y": 12.26,
      "ret3y": 41.16
    },
    {
      "code": "378006",
      "name": "摩根全球新兴市场混合(QDII)A",
      "type": "QDII",
      "nav": 1.4942,
      "ret1w": -0.04,
      "ret1m": -1.94,
      "ret3m": -3.24,
      "ret6m": -16.19,
      "ret1y": -12.28,
      "ret2y": 4.77,
      "ret3y": 31.93
    },
    {
      "code": "377016",
      "name": "摩根亚太优势混合(QDII)A",
      "type": "QDII",
      "nav": 1.1331,
      "ret1w": -0.84,
      "ret1m": -1.75,
      "ret3m": -2.61,
      "ret6m": -15.87,
      "ret1y": -15.42,
      "ret2y": -2.61,
      "ret3y": 14.27
    },
    {
      "code": "320017",
      "name": "诺安全球收益不动产(QDII)A",
      "type": "QDII",
      "nav": 1.289,
      "ret1w": 0.31,
      "ret1m": 0.55,
      "ret3m": -1.3,
      "ret6m": 0.78,
      "ret1y": -2.94,
      "ret2y": 6.62,
      "ret3y": -8.9
    },
    {
      "code": "320013",
      "name": "诺安全球黄金(QDII-FOF)A",
      "type": "QDII",
      "nav": 1.818,
      "ret1w": 1.28,
      "ret1m": 4.24,
      "ret3m": -7.24,
      "ret6m": -13.55,
      "ret1y": -11.75,
      "ret2y": -14.25,
      "ret3y": 26.82
    },
    {
      "code": "270023",
      "name": "广发全球精选股票(QDII)人民币A",
      "type": "QDII",
      "nav": 5.0408,
      "ret1w": 0.16,
      "ret1m": -2.06,
      "ret3m": -5.46,
      "ret6m": -21.21,
      "ret1y": -22.8,
      "ret2y": 5.93,
      "ret3y": 25.97
    },
    {
      "code": "952303",
      "name": "国泰海通中债1-3年政金债C",
      "type": "指数型",
      "nav": 1.0148,
      "ret1w": 0.04,
      "ret1m": 0.14,
      "ret3m": 0.01,
      "ret6m": 0.65,
      "ret1y": 1.19,
      "ret2y": 2.63,
      "ret3y": 3.44
    },
    {
      "code": "952003",
      "name": "国泰海通中债1-3年政金债A",
      "type": "指数型",
      "nav": 1.0025,
      "ret1w": 0.04,
      "ret1m": 0.15,
      "ret3m": 0.01,
      "ret6m": 0.68,
      "ret1y": 1.21,
      "ret2y": 2.7,
      "ret3y": 3.6
    },
    {
      "code": "740101",
      "name": "长安沪深300非周期A",
      "type": "指数型",
      "nav": 1.201,
      "ret1w": 0.5,
      "ret1m": -1.64,
      "ret3m": -1.56,
      "ret6m": -13.97,
      "ret1y": -20.88,
      "ret2y": -15.36,
      "ret3y": -2.44
    },
    {
      "code": "700002",
      "name": "平安深证300指数增强",
      "type": "指数型",
      "nav": 2.216,
      "ret1w": 1.14,
      "ret1m": -2.42,
      "ret3m": -3.15,
      "ret6m": -20.77,
      "ret1y": -25.03,
      "ret2y": -17.38,
      "ret3y": 3.21
    },
    {
      "code": "690008",
      "name": "民生中证内地资源主题指数A",
      "type": "指数型",
      "nav": 1.3943,
      "ret1w": 0.39,
      "ret1m": 0.15,
      "ret3m": -3.98,
      "ret6m": -18.28,
      "ret1y": -14.44,
      "ret2y": -8.56,
      "ret3y": 29.58
    },
    {
      "code": "673101",
      "name": "西部利得沪深300指数C",
      "type": "指数型",
      "nav": 1.8294,
      "ret1w": 0.27,
      "ret1m": -1.11,
      "ret3m": -1.4,
      "ret6m": -14.27,
      "ret1y": -15.1,
      "ret2y": -6.66,
      "ret3y": 5.97
    },
    {
      "code": "673100",
      "name": "西部利得沪深300指数A",
      "type": "指数型",
      "nav": 1.8839,
      "ret1w": 0.28,
      "ret1m": -1.1,
      "ret3m": -1.37,
      "ret6m": -14.18,
      "ret1y": -14.92,
      "ret2y": -6.28,
      "ret3y": 6.82
    },
    {
      "code": "660011",
      "name": "农银中证500指数A",
      "type": "指数型",
      "nav": 1.7025,
      "ret1w": 0.87,
      "ret1m": -0.82,
      "ret3m": -1.5,
      "ret6m": -14.55,
      "ret1y": -17.87,
      "ret2y": -7.54,
      "ret3y": 10.31
    },
    {
      "code": "660008",
      "name": "农银沪深300指数A",
      "type": "指数型",
      "nav": 1.5838,
      "ret1w": 0.5,
      "ret1m": -1.01,
      "ret3m": -0.99,
      "ret6m": -10.89,
      "ret1y": -13.98,
      "ret2y": -10.58,
      "ret3y": 3.37
    },
    {
      "code": "590007",
      "name": "中邮中证500指数增强A",
      "type": "指数型",
      "nav": 1.4518,
      "ret1w": 0.9,
      "ret1m": 0.07,
      "ret3m": -1.59,
      "ret6m": -8.03,
      "ret1y": -8.55,
      "ret2y": -1.18,
      "ret3y": 20.61
    },
    {
      "code": "585001",
      "name": "东吴中证新兴指数",
      "type": "指数型",
      "nav": 1.4779,
      "ret1w": 0.71,
      "ret1m": -3.66,
      "ret3m": -2.43,
      "ret6m": -23.46,
      "ret1y": -30.71,
      "ret2y": -18.37,
      "ret3y": 6.31
    },
    {
      "code": "540012",
      "name": "汇丰晋信恒生龙头指数A",
      "type": "指数型",
      "nav": 1.986,
      "ret1w": 0.16,
      "ret1m": -1.03,
      "ret3m": -1.42,
      "ret6m": -7.49,
      "ret1y": -4.73,
      "ret2y": -9.29,
      "ret3y": 4.13
    },
    {
      "code": "539003",
      "name": "建信富时100指数(QDII)A人民币",
      "type": "指数型",
      "nav": 1.4869,
      "ret1w": 0.41,
      "ret1m": 0.39,
      "ret3m": -0.58,
      "ret6m": -1.4,
      "ret1y": 3.69,
      "ret2y": 6.73,
      "ret3y": 26.84
    },
    {
      "code": "539001",
      "name": "建信纳斯达克100指数(QDII)A人民币",
      "type": "指数型",
      "nav": 3.1359,
      "ret1w": 0.58,
      "ret1m": -1.71,
      "ret3m": -3.44,
      "ret6m": -8.81,
      "ret1y": -8.09,
      "ret2y": -0.94,
      "ret3y": 14.26
    },
    {
      "code": "530018",
      "name": "建信深证100指数增强",
      "type": "指数型",
      "nav": 2.1594,
      "ret1w": 1.06,
      "ret1m": -2.25,
      "ret3m": -3.52,
      "ret6m": -20.88,
      "ret1y": -27.28,
      "ret2y": -19.08,
      "ret3y": 1.01
    },
    {
      "code": "970195",
      "name": "兴证资管金麒麟3个月(FOF)C",
      "type": "XZZGJQL3GYFOFC",
      "nav": 0.9492,
      "ret1w": 1.46,
      "ret1m": -0.71,
      "ret3m": -2.3,
      "ret6m": -19.65,
      "ret1y": -23.46,
      "ret2y": -14.61,
      "ret3y": 7.12
    },
    {
      "code": "970194",
      "name": "兴证资管金麒麟3个月(FOF)A",
      "type": "XZZGJQL3GYFOFA",
      "nav": 0.9528,
      "ret1w": 1.47,
      "ret1m": -0.7,
      "ret3m": -2.27,
      "ret6m": -19.5,
      "ret1y": -23.23,
      "ret2y": -14.51,
      "ret3y": 6.82
    },
    {
      "code": "952313",
      "name": "国泰海通君得益三个月持有混合(FOF)C",
      "type": "GTHTJDYSGYCYHHFOFC",
      "nav": 1.2043,
      "ret1w": -0.37,
      "ret1m": -1.14,
      "ret3m": -1.83,
      "ret6m": -13.63,
      "ret1y": -21.15,
      "ret2y": -12.39,
      "ret3y": 5.12
    },
    {
      "code": "952013",
      "name": "国泰海通君得益三个月持有混合(FOF)A",
      "type": "GTHTJDYSGYCYHHFOFA",
      "nav": 1.2332,
      "ret1w": -0.37,
      "ret1m": -1.13,
      "ret3m": -1.8,
      "ret6m": -13.54,
      "ret1y": -20.98,
      "ret2y": -12.03,
      "ret3y": 5.97
    },
    {
      "code": "890008",
      "name": "长江智选3个月持有混合(FOF)A",
      "type": "CJZX3GYCYHHFOFA",
      "nav": 1.7439,
      "ret1w": 0.77,
      "ret1m": -1.32,
      "ret3m": 3.51,
      "ret6m": -13.75,
      "ret1y": -25.33,
      "ret2y": -7.97,
      "ret3y": 19.81
    },
    {
      "code": "881011",
      "name": "招商资管睿丰三个月持有期债券C",
      "type": "ZSZGRFSGYCYQZQC",
      "nav": 1.1547,
      "ret1w": 0.07,
      "ret1m": 0.11,
      "ret3m": -0.57,
      "ret6m": -0.64,
      "ret1y": -0.99,
      "ret2y": 0.7,
      "ret3y": 3.89
    },
    {
      "code": "881010",
      "name": "招商资管睿丰三个月持有期债券A",
      "type": "ZSZGRFSGYCYQZQA",
      "nav": 1.1754,
      "ret1w": 0.07,
      "ret1m": 0.12,
      "ret3m": -0.54,
      "ret6m": -0.56,
      "ret1y": -0.84,
      "ret2y": 1.01,
      "ret3y": 4.53
    },
    {
      "code": "880002",
      "name": "招商资管招朝鑫中短债债券A",
      "type": "ZSZGZCXZDZZQA",
      "nav": 1.0894,
      "ret1w": 0.01,
      "ret1m": 0.08,
      "ret3m": 0.09,
      "ret6m": 0.41,
      "ret1y": 0.78,
      "ret2y": 1.88,
      "ret3y": 3.11
    },
    {
      "code": "750003",
      "name": "安信目标收益债券C",
      "type": "AXMBSYZQC",
      "nav": 1.4115,
      "ret1w": 0.01,
      "ret1m": 0.09,
      "ret3m": -0.1,
      "ret6m": 0.13,
      "ret1y": 0.16,
      "ret2y": 0.58,
      "ret3y": 3.21
    },
    {
      "code": "750002",
      "name": "安信目标收益债券A",
      "type": "AXMBSYZQA",
      "nav": 1.4654,
      "ret1w": 0.02,
      "ret1m": 0.1,
      "ret3m": -0.07,
      "ret6m": 0.23,
      "ret1y": 0.36,
      "ret2y": 0.98,
      "ret3y": 4.05
    },
    {
      "code": "720003",
      "name": "财通收益增强债券A",
      "type": "CTSYZQZQA",
      "nav": 1.842,
      "ret1w": 0.63,
      "ret1m": -1.75,
      "ret3m": -2.44,
      "ret6m": -12.48,
      "ret1y": -11.78,
      "ret2y": 5.99,
      "ret3y": 27.29
    },
    {
      "code": "720002",
      "name": "财通可转债债券A",
      "type": "CTKZZZQA",
      "nav": 0.9828,
      "ret1w": 0.8,
      "ret1m": -1.99,
      "ret3m": -4.8,
      "ret6m": -20.02,
      "ret1y": -20.47,
      "ret2y": -13.62,
      "ret3y": 3.02
    }
  ],
  "fundHistories": {
    "671030": [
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
      }
    ],
    "580008": [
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
      }
    ],
    "540010": [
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
      }
    ],
    "540009": [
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
      }
    ],
    "540008": [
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
      }
    ],
    "540007": [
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
      }
    ],
    "540006": [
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
      }
    ],
    "519975": [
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
      }
    ],
    "519965": [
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
      }
    ],
    "519935": [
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
      }
    ],
    "519714": [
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
      }
    ],
    "519673": [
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
      }
    ],
    "519606": [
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
      }
    ],
    "519193": [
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
      }
    ],
    "501219": [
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
      }
    ],
    "501201": [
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
      }
    ],
    "450009": [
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
      }
    ],
    "399011": [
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
      }
    ],
    "376510": [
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
      }
    ],
    "360001": [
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
      }
    ],
    "970185": [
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
      }
    ],
    "970184": [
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
      }
    ],
    "970121": [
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
      }
    ],
    "970119": [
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
      }
    ],
    "970069": [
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
      }
    ],
    "970067": [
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
      }
    ],
    "959991": [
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
      }
    ],
    "952099": [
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
      }
    ],
    "952035": [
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
      }
    ],
    "952004": [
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
      }
    ],
    "881007": [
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
      }
    ],
    "880007": [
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
      }
    ],
    "770001": [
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
      }
    ],
    "762001": [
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
      }
    ],
    "750005": [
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
      }
    ],
    "750001": [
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
      }
    ],
    "740001": [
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
      }
    ],
    "730002": [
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
      }
    ],
    "730001": [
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
      }
    ],
    "720001": [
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
      }
    ]
  },
  "fundPremium": [
    {
      "code": "671030",
      "name": "西部利得事件驱动股票A",
      "type": "股票型",
      "discount": -0.06,
      "nav": 3.9872,
      "price": 3.9872,
      "signal": "正常"
    },
    {
      "code": "580008",
      "name": "东吴新产业精选股票A",
      "type": "股票型",
      "discount": 0.28,
      "nav": 2.7169,
      "price": 2.7169,
      "signal": "正常"
    },
    {
      "code": "540010",
      "name": "汇丰晋信科技先锋股票",
      "type": "股票型",
      "discount": 0.45,
      "nav": 3.4084,
      "price": 3.4084,
      "signal": "正常"
    },
    {
      "code": "540009",
      "name": "汇丰晋信消费红利股票",
      "type": "股票型",
      "discount": -0.27,
      "nav": 0.8098,
      "price": 0.8098,
      "signal": "正常"
    },
    {
      "code": "540008",
      "name": "汇丰晋信低碳先锋股票A",
      "type": "股票型",
      "discount": 0.09,
      "nav": 1.7757,
      "price": 1.7757,
      "signal": "正常"
    },
    {
      "code": "540007",
      "name": "汇丰晋信中小盘股票",
      "type": "股票型",
      "discount": -0.05,
      "nav": 2.4618,
      "price": 2.4618,
      "signal": "正常"
    },
    {
      "code": "540006",
      "name": "汇丰晋信大盘股票A",
      "type": "股票型",
      "discount": 0.02,
      "nav": 5.2359,
      "price": 5.2359,
      "signal": "正常"
    },
    {
      "code": "519975",
      "name": "长信量化中小盘股票A",
      "type": "股票型",
      "discount": 0.11,
      "nav": 1.633,
      "price": 1.633,
      "signal": "正常"
    },
    {
      "code": "519965",
      "name": "长信量化多策略股票A",
      "type": "股票型",
      "discount": 0.14,
      "nav": 1.1156,
      "price": 1.1156,
      "signal": "正常"
    },
    {
      "code": "519935",
      "name": "长信创新驱动股票A",
      "type": "股票型",
      "discount": 0.19,
      "nav": 2.467,
      "price": 2.467,
      "signal": "正常"
    },
    {
      "code": "519714",
      "name": "交银消费新驱动股票A",
      "type": "股票型",
      "discount": -0.25,
      "nav": 1.231,
      "price": 1.231,
      "signal": "正常"
    },
    {
      "code": "519673",
      "name": "银河康乐股票A",
      "type": "股票型",
      "discount": -0.02,
      "nav": 2.117,
      "price": 2.117,
      "signal": "正常"
    },
    {
      "code": "519606",
      "name": "国泰金鑫股票A",
      "type": "股票型",
      "discount": -0.05,
      "nav": 1.3835,
      "price": 1.3835,
      "signal": "正常"
    },
    {
      "code": "519193",
      "name": "万家消费成长A",
      "type": "股票型",
      "discount": -0.18,
      "nav": 1.9499,
      "price": 1.9499,
      "signal": "正常"
    },
    {
      "code": "501219",
      "name": "华夏智胜先锋股票(LOF)A",
      "type": "股票型",
      "discount": 0.14,
      "nav": 1.4124,
      "price": 1.4124,
      "signal": "正常"
    },
    {
      "code": "501201",
      "name": "红土创新科技创新股票(LOF)A",
      "type": "股票型",
      "discount": 0.36,
      "nav": 1.4325,
      "price": 1.4325,
      "signal": "正常"
    },
    {
      "code": "450009",
      "name": "国富中小盘股票A",
      "type": "股票型",
      "discount": -0.12,
      "nav": 2.6432,
      "price": 2.6432,
      "signal": "正常"
    },
    {
      "code": "399011",
      "name": "中海医疗保健主题股票A",
      "type": "股票型",
      "discount": 0.01,
      "nav": 0.915,
      "price": 0.915,
      "signal": "正常"
    },
    {
      "code": "376510",
      "name": "摩根大盘蓝筹股票A",
      "type": "股票型",
      "discount": -0.18,
      "nav": 2.5088,
      "price": 2.5088,
      "signal": "正常"
    },
    {
      "code": "360001",
      "name": "光大量化股票A",
      "type": "股票型",
      "discount": 0.08,
      "nav": 1.1904,
      "price": 1.1904,
      "signal": "正常"
    }
  ],
  "fundRiskMetrics": [
    {
      "code": "671030",
      "name": "西部利得事件驱动股票A",
      "type": "股票型",
      "maxDrawdown": 1.78,
      "sharpe": -2.83,
      "calmar": -2.83
    },
    {
      "code": "580008",
      "name": "东吴新产业精选股票A",
      "type": "股票型",
      "maxDrawdown": 8.42,
      "sharpe": -4.14,
      "calmar": -4.14
    },
    {
      "code": "540010",
      "name": "汇丰晋信科技先锋股票",
      "type": "股票型",
      "maxDrawdown": 13.41,
      "sharpe": -2.95,
      "calmar": -2.95
    },
    {
      "code": "540009",
      "name": "汇丰晋信消费红利股票",
      "type": "股票型",
      "maxDrawdown": 8.0,
      "sharpe": 1.98,
      "calmar": 1.98
    },
    {
      "code": "540008",
      "name": "汇丰晋信低碳先锋股票A",
      "type": "股票型",
      "maxDrawdown": 2.83,
      "sharpe": -4.03,
      "calmar": -4.03
    },
    {
      "code": "540007",
      "name": "汇丰晋信中小盘股票",
      "type": "股票型",
      "maxDrawdown": 1.62,
      "sharpe": -2.43,
      "calmar": -2.43
    },
    {
      "code": "540006",
      "name": "汇丰晋信大盘股票A",
      "type": "股票型",
      "maxDrawdown": 0.61,
      "sharpe": -0.43,
      "calmar": -0.43
    },
    {
      "code": "519975",
      "name": "长信量化中小盘股票A",
      "type": "股票型",
      "maxDrawdown": 3.15,
      "sharpe": -2.49,
      "calmar": -2.49
    },
    {
      "code": "519965",
      "name": "长信量化多策略股票A",
      "type": "股票型",
      "maxDrawdown": 4.35,
      "sharpe": -2.29,
      "calmar": -2.29
    },
    {
      "code": "519935",
      "name": "长信创新驱动股票A",
      "type": "股票型",
      "maxDrawdown": 5.56,
      "sharpe": -3.19,
      "calmar": -3.19
    },
    {
      "code": "519714",
      "name": "交银消费新驱动股票A",
      "type": "股票型",
      "maxDrawdown": 7.41,
      "sharpe": 1.72,
      "calmar": 1.72
    },
    {
      "code": "519673",
      "name": "银河康乐股票A",
      "type": "股票型",
      "maxDrawdown": 0.7,
      "sharpe": -0.86,
      "calmar": -0.86
    },
    {
      "code": "519606",
      "name": "国泰金鑫股票A",
      "type": "股票型",
      "maxDrawdown": 1.44,
      "sharpe": -8.09,
      "calmar": -8.09
    },
    {
      "code": "519193",
      "name": "万家消费成长A",
      "type": "股票型",
      "maxDrawdown": 5.46,
      "sharpe": 0.86,
      "calmar": 0.86
    },
    {
      "code": "501219",
      "name": "华夏智胜先锋股票(LOF)A",
      "type": "股票型",
      "maxDrawdown": 4.16,
      "sharpe": -2.23,
      "calmar": -2.23
    },
    {
      "code": "501201",
      "name": "红土创新科技创新股票(LOF)A",
      "type": "股票型",
      "maxDrawdown": 10.75,
      "sharpe": -4.12,
      "calmar": -4.12
    },
    {
      "code": "450009",
      "name": "国富中小盘股票A",
      "type": "股票型",
      "maxDrawdown": 3.48,
      "sharpe": 0.38,
      "calmar": 0.38
    },
    {
      "code": "399011",
      "name": "中海医疗保健主题股票A",
      "type": "股票型",
      "maxDrawdown": 0.17,
      "sharpe": 1.35,
      "calmar": 1.35
    },
    {
      "code": "376510",
      "name": "摩根大盘蓝筹股票A",
      "type": "股票型",
      "maxDrawdown": 5.35,
      "sharpe": 1.11,
      "calmar": 1.11
    },
    {
      "code": "360001",
      "name": "光大量化股票A",
      "type": "股票型",
      "maxDrawdown": 2.33,
      "sharpe": -0.81,
      "calmar": -0.81
    }
  ],
  "news": [
    {
      "title": "中央经济工作会议12月9日至10日在北京举行。会议分析当前经济形势，为2027年经济工作定调，并明确要把握好六个重大问题。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "03:24",
      "impact": "neutral"
    },
    {
      "title": "12月9日至10日，中央经济工作会议在北京举行。会议指出，完善资本市场稳市机制，促进资本市场平稳健康发展。综合多位机构人士在接受《每日经济新闻》记者采访时的看法，可以从两个层面来理解：一是这意味着资本市场稳定被纳入2027年经济工作重点，已成为宏观治理的重要一环；二是表明稳市安排正在走向“制度化、常态化”，可预期性持续增强。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "02:53",
      "impact": "neutral"
    },
    {
      "title": "一年一度的中央经济工作会议落幕，明年A股投资的机会藏在哪里？12月9日至10日，中央经济工作会议在北京举行，部署2027年经济工作。会议提出，把实施扩大内需战略和就业优先战略摆在突出位置，实施积极有为的宏观政策。从投资角度看，今年会议通稿中有几处细节颇值得关注。一是“六张网”被两次提及，既有重大工程项目的部署，又有金融支持的安排。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "10:25",
      "impact": "neutral"
    },
    {
      "title": "12月9日至10日，中央经济工作会议在北京举行，总结2026年经济工作，分析当前经济形势，部署2027年经济工作。本周初召开的中央政治局会议已定下总基调：坚持稳中求进、以进促稳，保持宏观政策基本稳定。本次会议在此基础上进一步细化政策安排，把“路线图”转化为“施工图”。2027年是“十五五”规划实施的关键推进之年，也是党的二十一大召开之年。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "07:35",
      "impact": "neutral"
    },
    {
      "title": "本文来源：时代周报12月11日，海关总署广东分署发布外贸数据，今年前11个月，广东货物贸易进出口达10.81万亿元，较去年同期（下同）增长25.7%，占全国进出口总值的21.7%，较去年同期提升0.8个百分点。其中，出口6.35万亿元，增长15.6%；进口4.46万亿元，增长43.4%；贸易顺差1.89万亿元，收窄20.6%。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "10:59",
      "impact": "neutral"
    },
    {
      "title": "中央经济工作会议12月9日至10日在北京举行。会议总结2026年经济工作，分析当前经济形势，部署2027年经济工作。对于本次会议的定调及其对市场的影响，澎湃新闻梳理了10家券商的观点。大部分券商认为，会议延续积极有为的宏观政策取向，更加重视以内需和就业为核心的总量问题。特别是会议将完善资本市场稳市机制纳入统筹发展和安全的部署，“稳市场”的信号更加明确，强化A股市场偏底部支撑。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "10:57",
      "impact": "neutral"
    },
    {
      "title": "进入12月，2026年国家家电以旧换新政策步入收官倒计时，上海家电数码市场迎来一波强劲的“翘尾”行情。针对近期坊间流传的“国补余额不足、将提前截止”的不实传言，记者走访本市多家家电卖场获悉，当前补贴额度充足、申报通道全程顺畅，“国补”“市补”可叠加商家年末让利活动，市场换新热情持续走高。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "10:51",
      "impact": "neutral"
    },
    {
      "title": "2027年中国将持续发力化解地方政府债务风险。12月9日至10日，中央经济工作会议在北京举行。会议在部署明年经济工作时要求统筹发展和安全，其中提出扎实有序化解地方政府债务风险，实施好一揽子化债方案，严肃查处违规新增隐性债务、虚假化债。确保融资平台按时退出，优化完善相关金融支持政策。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "10:49",
      "impact": "neutral"
    },
    {
      "title": "中新网雄安12月11日电(李玉素韩冰)12月10日，雄安新区服务北京非首都功能疏解单位第60期“双周协调会”—高新区专场在雄安新区举行。雄安新区综合服务中心统筹组织中国人民大学雄安未来智造产业研究院、中交雄安投资有限公司、中交雄安产业发展有限公司，以及雄安新区自然资源和规划局、雄安新区公共服务局、雄安高新技术产业开发区管理委员会等21家单位参加。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "10:48",
      "impact": "neutral"
    },
    {
      "title": "中央经济工作会议12月9日至10日在北京举行。房地产首次被放在“推动经济转型发展”的工作要点下进行讨论。会议指出，构建房地产发展新模式是推动经济转型发展的一项重要举措，要坚定不移控增量、分类施策去库存，完善住房需求支持政策，鼓励地方积极探索城市更新可持续发展模式，推动房地产发展新模式基础制度平稳落地，努力稳住房地产市场。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "10:46",
      "impact": "neutral"
    }
  ],
  "sentimentIndex": {
    "score": 43,
    "label": "中性",
    "upDownRatio": "1,137/2,431",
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
