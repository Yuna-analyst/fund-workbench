// 基金分析工作台 - 数据层
// 数据源: 腾讯行情 + 东方财富公开API
// 自动生成于 2026-12-06 18:39:16
// 交易日数据, 仅供参考
window.fundData = {
  "updateTime": "2026-12-06 18:39 · 收市",
  "marketStatus": "closed",
  "dataSource": "腾讯行情 + 东方财富",
  "tradingDate": "2026-12-04",
  "indices": [
    {
      "name": "上证指数",
      "code": "000001",
      "value": 3618.69,
      "change": -45.33,
      "changePct": "-1.24%",
      "high": 3685.62,
      "low": 3607.62,
      "volume": 538890760.0,
      "amount": 934160270000.0
    },
    {
      "name": "深证成指",
      "code": "399001",
      "value": 10701.06,
      "change": -334.14,
      "changePct": "-3.03%",
      "high": 11147.61,
      "low": 10701.06,
      "volume": 710847894.0,
      "amount": 1089100410000.0
    },
    {
      "name": "创业板指",
      "code": "399006",
      "value": 2354.09,
      "change": -110.42,
      "changePct": "-4.48%",
      "high": 2502.82,
      "low": 2354.09,
      "volume": 210440288.0,
      "amount": 518066640000.0
    },
    {
      "name": "科创50",
      "code": "000688",
      "value": 1361.08,
      "change": -22.12,
      "changePct": "-1.60%",
      "high": 1416.28,
      "low": 1356.61,
      "volume": 12617246.0,
      "amount": 125706830000.0
    },
    {
      "name": "沪深300",
      "code": "000300",
      "value": 4005.79,
      "change": -54.14,
      "changePct": "-1.33%",
      "high": 4085.97,
      "low": 3992.69,
      "volume": 203372759.0,
      "amount": 530201970000.0
    },
    {
      "name": "中证500",
      "code": "000905",
      "value": 6415.04,
      "change": -179.27,
      "changePct": "-2.72%",
      "high": 6681.21,
      "low": 6415.04,
      "volume": 178208012.0,
      "amount": 393938710000.0
    }
  ],
  "marketKPIs": {
    "totalAmount": {
      "val": "3.59万亿",
      "label": "成交额",
      "rawAmount": 3591174830000.0,
      "change": ""
    },
    "upDown": {
      "val": "1,080/2,460",
      "label": "涨/跌家数",
      "rawUp": 1080,
      "rawDown": 2460,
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
    "totalInflow": 6.66,
    "totalOutflow": 0,
    "netFlow": 6.66,
    "netFlowTrend": [
      1.33,
      2.66,
      4.0,
      5.33,
      6.66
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
      "inflow": 3.47,
      "pct": 1.11
    },
    {
      "name": "白酒",
      "inflow": 2.59,
      "pct": 2.46
    },
    {
      "name": "医药",
      "inflow": 0.94,
      "pct": 0.52
    },
    {
      "name": "家电",
      "inflow": 0.13,
      "pct": 0.29
    },
    {
      "name": "食品",
      "inflow": 0.1,
      "pct": 1.14
    },
    {
      "name": "基建",
      "inflow": -0.01,
      "pct": -1.28
    },
    {
      "name": "计算机",
      "inflow": -0.05,
      "pct": -1.86
    },
    {
      "name": "钢铁",
      "inflow": -0.11,
      "pct": -2.27
    },
    {
      "name": "农业",
      "inflow": -0.18,
      "pct": -0.29
    },
    {
      "name": "地产",
      "inflow": -0.22,
      "pct": -2.15
    },
    {
      "name": "光伏",
      "inflow": -0.44,
      "pct": -3.15
    },
    {
      "name": "云计算",
      "inflow": -0.47,
      "pct": -2.12
    },
    {
      "name": "传媒",
      "inflow": -0.94,
      "pct": -2.65
    },
    {
      "name": "医疗",
      "inflow": -1.0,
      "pct": -0.91
    },
    {
      "name": "军工",
      "inflow": -1.0,
      "pct": -1.82
    },
    {
      "name": "煤炭",
      "inflow": -1.3,
      "pct": -1.92
    },
    {
      "name": "创新药",
      "inflow": -1.59,
      "pct": -1.26
    },
    {
      "name": "券商",
      "inflow": -2.07,
      "pct": -1.28
    },
    {
      "name": "芯片",
      "inflow": -2.5,
      "pct": -1.64
    },
    {
      "name": "半导体",
      "inflow": -4.3,
      "pct": -2.38
    }
  ],
  "sectors": [
    {
      "name": "白酒",
      "code": "512690",
      "price": 0.459,
      "changePct": 2.46,
      "change": 0.011,
      "turnover": 8.63
    },
    {
      "name": "食品",
      "code": "515710",
      "price": 0.532,
      "changePct": 1.14,
      "change": 0.006,
      "turnover": 0.35
    },
    {
      "name": "银行",
      "code": "512800",
      "price": 0.91,
      "changePct": 1.11,
      "change": 0.01,
      "turnover": 11.58
    },
    {
      "name": "医药",
      "code": "512010",
      "price": 0.384,
      "changePct": 0.52,
      "change": 0.002,
      "turnover": 3.13
    },
    {
      "name": "家电",
      "code": "159996",
      "price": 1.402,
      "changePct": 0.29,
      "change": 0.004,
      "turnover": 0.44
    },
    {
      "name": "农业",
      "code": "159825",
      "price": 0.699,
      "changePct": -0.29,
      "change": -0.002,
      "turnover": 0.59
    },
    {
      "name": "医疗",
      "code": "512170",
      "price": 0.328,
      "changePct": -0.91,
      "change": -0.003,
      "turnover": 3.33
    },
    {
      "name": "创新药",
      "code": "159992",
      "price": 0.785,
      "changePct": -1.26,
      "change": -0.01,
      "turnover": 5.31
    },
    {
      "name": "券商",
      "code": "512000",
      "price": 0.461,
      "changePct": -1.28,
      "change": -0.006,
      "turnover": 6.9
    },
    {
      "name": "基建",
      "code": "516950",
      "price": 0.923,
      "changePct": -1.28,
      "change": -0.012,
      "turnover": 0.05
    },
    {
      "name": "芯片",
      "code": "159995",
      "price": 0.902,
      "changePct": -1.64,
      "change": -0.015,
      "turnover": 8.35
    },
    {
      "name": "军工",
      "code": "512660",
      "price": 0.97,
      "changePct": -1.82,
      "change": -0.018,
      "turnover": 3.34
    },
    {
      "name": "计算机",
      "code": "512720",
      "price": 1.005,
      "changePct": -1.86,
      "change": -0.019,
      "turnover": 0.18
    },
    {
      "name": "煤炭",
      "code": "515220",
      "price": 1.122,
      "changePct": -1.92,
      "change": -0.022,
      "turnover": 4.33
    },
    {
      "name": "云计算",
      "code": "516510",
      "price": 1.433,
      "changePct": -2.12,
      "change": -0.031,
      "turnover": 1.56
    },
    {
      "name": "地产",
      "code": "512200",
      "price": 1.045,
      "changePct": -2.15,
      "change": -0.023,
      "turnover": 0.72
    },
    {
      "name": "钢铁",
      "code": "515210",
      "price": 0.989,
      "changePct": -2.27,
      "change": -0.023,
      "turnover": 0.37
    },
    {
      "name": "半导体",
      "code": "512480",
      "price": 0.821,
      "changePct": -2.38,
      "change": -0.02,
      "turnover": 14.33
    },
    {
      "name": "传媒",
      "code": "512980",
      "price": 0.735,
      "changePct": -2.65,
      "change": -0.02,
      "turnover": 3.15
    },
    {
      "name": "光伏",
      "code": "515790",
      "price": 0.646,
      "changePct": -3.15,
      "change": -0.021,
      "turnover": 1.48
    },
    {
      "name": "电子",
      "code": "515260",
      "price": 0.636,
      "changePct": -3.2,
      "change": -0.021,
      "turnover": 0.37
    },
    {
      "name": "人工智能",
      "code": "515980",
      "price": 0.785,
      "changePct": -3.56,
      "change": -0.029,
      "turnover": 2.25
    },
    {
      "name": "游戏",
      "code": "516010",
      "price": 0.883,
      "changePct": -3.71,
      "change": -0.034,
      "turnover": 0.77
    },
    {
      "name": "新能源",
      "code": "516160",
      "price": 1.822,
      "changePct": -4.0,
      "change": -0.076,
      "turnover": 1.01
    },
    {
      "name": "新能源车",
      "code": "515030",
      "price": 1.2,
      "changePct": -4.0,
      "change": -0.05,
      "turnover": 1.19
    },
    {
      "name": "有色",
      "code": "512400",
      "price": 1.286,
      "changePct": -4.17,
      "change": -0.056,
      "turnover": 4.55
    },
    {
      "name": "5G",
      "code": "515050",
      "price": 0.658,
      "changePct": -5.73,
      "change": -0.04,
      "turnover": 9.25
    },
    {
      "name": "通信",
      "code": "515880",
      "price": 0.422,
      "changePct": -6.22,
      "change": -0.028,
      "turnover": 39.3
    }
  ],
  "etfFlow": [
    {
      "name": "医药ETF",
      "code": "512010",
      "price": 0.384,
      "changePct": 0.52,
      "amount": 3.13,
      "netFlow": 0.78
    },
    {
      "name": "新能源ETF",
      "code": "516160",
      "price": 1.822,
      "changePct": -4.0,
      "amount": 1.01,
      "netFlow": -0.25
    },
    {
      "name": "券商ETF",
      "code": "512000",
      "price": 0.461,
      "changePct": -1.28,
      "amount": 6.9,
      "netFlow": -1.72
    },
    {
      "name": "沪深300ETF",
      "code": "159919",
      "price": 4.26,
      "changePct": -1.23,
      "amount": 7.53,
      "netFlow": -1.88
    },
    {
      "name": "半导体ETF",
      "code": "512480",
      "price": 0.821,
      "changePct": -2.38,
      "amount": 14.33,
      "netFlow": -3.58
    },
    {
      "name": "上证50ETF",
      "code": "510050",
      "price": 2.891,
      "changePct": -0.14,
      "amount": 38.71,
      "netFlow": -9.68
    },
    {
      "name": "沪深300ETF",
      "code": "510310",
      "price": 3.974,
      "changePct": -0.92,
      "amount": 75.13,
      "netFlow": -18.78
    },
    {
      "name": "中证500ETF",
      "code": "510500",
      "price": 6.445,
      "changePct": -2.92,
      "amount": 81.39,
      "netFlow": -20.35
    },
    {
      "name": "科创50ETF",
      "code": "588000",
      "price": 1.442,
      "changePct": -1.17,
      "amount": 130.13,
      "netFlow": -32.53
    },
    {
      "name": "沪深300ETF",
      "code": "510300",
      "price": 4.08,
      "changePct": -1.19,
      "amount": 158.92,
      "netFlow": -39.73
    }
  ],
  "nationalTeamETF": [
    {
      "name": "华泰柏瑞沪深300ETF",
      "code": "510300",
      "price": 4.08,
      "changePct": -1.19,
      "amount": 158.92,
      "share": "--",
      "shareChange": "--",
      "status": "正常"
    },
    {
      "name": "华夏上证50ETF",
      "code": "510050",
      "price": 2.891,
      "changePct": -0.14,
      "amount": 38.71,
      "share": "--",
      "shareChange": "--",
      "status": "正常"
    },
    {
      "name": "南方中证500ETF",
      "code": "510500",
      "price": 6.445,
      "changePct": -2.92,
      "amount": 81.39,
      "share": "--",
      "shareChange": "--",
      "status": "正常"
    },
    {
      "name": "嘉实沪深300ETF",
      "code": "159919",
      "price": 4.26,
      "changePct": -1.23,
      "amount": 7.53,
      "share": "--",
      "shareChange": "--",
      "status": "正常"
    },
    {
      "name": "易方达沪深300ETF",
      "code": "510310",
      "price": 3.974,
      "changePct": -0.92,
      "amount": 75.13,
      "share": "--",
      "shareChange": "--",
      "status": "正常"
    }
  ],
  "sectorCrowding": [
    {
      "name": "白酒",
      "turnover": 8.63,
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
      "name": "银行",
      "turnover": 11.58,
      "percentile": 55,
      "level": "中",
      "status": "适中"
    },
    {
      "name": "医药",
      "turnover": 3.13,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "家电",
      "turnover": 0.44,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "农业",
      "turnover": 0.59,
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
      "name": "创新药",
      "turnover": 5.31,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "券商",
      "turnover": 6.9,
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
      "name": "芯片",
      "turnover": 8.35,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "军工",
      "turnover": 3.34,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "计算机",
      "turnover": 0.18,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "煤炭",
      "turnover": 4.33,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "云计算",
      "turnover": 1.56,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "地产",
      "turnover": 0.72,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "钢铁",
      "turnover": 0.37,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "半导体",
      "turnover": 14.33,
      "percentile": 55,
      "level": "中",
      "status": "适中"
    },
    {
      "name": "传媒",
      "turnover": 3.15,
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
    }
  ],
  "funds": [
    {
      "code": "671030",
      "name": "西部利得事件驱动股票A",
      "type": "股票型",
      "nav": 3.8701,
      "ret1w": -1.78,
      "ret1m": 4.53,
      "ret3m": -1.57,
      "ret6m": -13.54,
      "ret1y": -23.41,
      "ret2y": 0.64,
      "ret3y": 65.98
    },
    {
      "code": "580008",
      "name": "东吴新产业精选股票A",
      "type": "股票型",
      "nav": 2.7487,
      "ret1w": -4.51,
      "ret1m": -3.9,
      "ret3m": -4.81,
      "ret6m": -31.81,
      "ret1y": -45.78,
      "ret2y": -28.89,
      "ret3y": 1.69
    },
    {
      "code": "540010",
      "name": "汇丰晋信科技先锋股票",
      "type": "股票型",
      "nav": 3.4916,
      "ret1w": -6.71,
      "ret1m": 0.53,
      "ret3m": 5.22,
      "ret6m": -36.81,
      "ret1y": -43.83,
      "ret2y": 3.71,
      "ret3y": 81.05
    },
    {
      "code": "540009",
      "name": "汇丰晋信消费红利股票",
      "type": "股票型",
      "nav": 0.7786,
      "ret1w": 1.27,
      "ret1m": 2.37,
      "ret3m": 2.41,
      "ret6m": 7.26,
      "ret1y": 16.02,
      "ret2y": -1.62,
      "ret3y": 4.92
    },
    {
      "code": "540008",
      "name": "汇丰晋信低碳先锋股票A",
      "type": "股票型",
      "nav": 1.7573,
      "ret1w": -2.91,
      "ret1m": -3.1,
      "ret3m": -13.74,
      "ret6m": -14.15,
      "ret1y": -29.02,
      "ret2y": -32.99,
      "ret3y": -29.83
    },
    {
      "code": "540007",
      "name": "汇丰晋信中小盘股票",
      "type": "股票型",
      "nav": 2.3804,
      "ret1w": -2.26,
      "ret1m": -1.7,
      "ret3m": -10.71,
      "ret6m": -11.48,
      "ret1y": -20.4,
      "ret2y": -31.43,
      "ret3y": -3.55
    },
    {
      "code": "540006",
      "name": "汇丰晋信大盘股票A",
      "type": "股票型",
      "nav": 5.1452,
      "ret1w": -2.13,
      "ret1m": -3.25,
      "ret3m": -6.23,
      "ret6m": -6.76,
      "ret1y": -4.91,
      "ret2y": -3.58,
      "ret3y": 24.85
    },
    {
      "code": "519975",
      "name": "长信量化中小盘股票A",
      "type": "股票型",
      "nav": 1.599,
      "ret1w": -4.14,
      "ret1m": 1.4,
      "ret3m": -4.82,
      "ret6m": -15.13,
      "ret1y": -20.33,
      "ret2y": -10.02,
      "ret3y": 20.41
    },
    {
      "code": "519965",
      "name": "长信量化多策略股票A",
      "type": "股票型",
      "nav": 1.1066,
      "ret1w": -3.68,
      "ret1m": -0.08,
      "ret3m": -3.8,
      "ret6m": -16.51,
      "ret1y": -21.26,
      "ret2y": -10.03,
      "ret3y": 6.1
    },
    {
      "code": "519935",
      "name": "长信创新驱动股票A",
      "type": "股票型",
      "nav": 2.49,
      "ret1w": -2.81,
      "ret1m": -0.4,
      "ret3m": -4.19,
      "ret6m": -24.68,
      "ret1y": -30.0,
      "ret2y": 13.28,
      "ret3y": 98.25
    },
    {
      "code": "519714",
      "name": "交银消费新驱动股票A",
      "type": "股票型",
      "nav": 1.185,
      "ret1w": 1.02,
      "ret1m": 2.51,
      "ret3m": 1.54,
      "ret6m": 4.22,
      "ret1y": 12.32,
      "ret2y": -4.28,
      "ret3y": -6.03
    },
    {
      "code": "519673",
      "name": "银河康乐股票A",
      "type": "股票型",
      "nav": 2.028,
      "ret1w": -3.75,
      "ret1m": -1.17,
      "ret3m": -10.23,
      "ret6m": -14.1,
      "ret1y": -11.21,
      "ret2y": -18.49,
      "ret3y": -6.37
    },
    {
      "code": "519606",
      "name": "国泰金鑫股票A",
      "type": "股票型",
      "nav": 1.3456,
      "ret1w": -1.8,
      "ret1m": 5.28,
      "ret3m": 11.88,
      "ret6m": -17.24,
      "ret1y": -49.12,
      "ret2y": -52.48,
      "ret3y": -28.58
    },
    {
      "code": "519193",
      "name": "万家消费成长A",
      "type": "股票型",
      "nav": 1.8945,
      "ret1w": 0.69,
      "ret1m": 1.34,
      "ret3m": -2.25,
      "ret6m": -4.15,
      "ret1y": 4.08,
      "ret2y": -1.07,
      "ret3y": -2.35
    },
    {
      "code": "501219",
      "name": "华夏智胜先锋股票(LOF)A",
      "type": "股票型",
      "nav": 1.3964,
      "ret1w": -3.87,
      "ret1m": 1.96,
      "ret3m": -1.79,
      "ret6m": -14.38,
      "ret1y": -20.35,
      "ret2y": -9.27,
      "ret3y": 17.55
    },
    {
      "code": "501201",
      "name": "红土创新科技创新股票(LOF)A",
      "type": "股票型",
      "nav": 1.4569,
      "ret1w": -5.59,
      "ret1m": 4.29,
      "ret3m": -2.97,
      "ret6m": -35.04,
      "ret1y": -50.6,
      "ret2y": 7.93,
      "ret3y": 44.48
    },
    {
      "code": "450009",
      "name": "国富中小盘股票A",
      "type": "股票型",
      "nav": 2.5604,
      "ret1w": -0.89,
      "ret1m": 0.09,
      "ret3m": -1.21,
      "ret6m": -1.11,
      "ret1y": -1.18,
      "ret2y": -4.26,
      "ret3y": 3.08
    },
    {
      "code": "399011",
      "name": "中海医疗保健主题股票A",
      "type": "股票型",
      "nav": 0.905,
      "ret1w": -1.2,
      "ret1m": -0.44,
      "ret3m": -3.72,
      "ret6m": -11.36,
      "ret1y": 3.43,
      "ret2y": -13.65,
      "ret3y": -17.12
    },
    {
      "code": "376510",
      "name": "摩根大盘蓝筹股票A",
      "type": "股票型",
      "nav": 2.4466,
      "ret1w": 1.0,
      "ret1m": 1.36,
      "ret3m": 1.44,
      "ret6m": 2.85,
      "ret1y": 6.58,
      "ret2y": 3.32,
      "ret3y": 12.5
    },
    {
      "code": "360001",
      "name": "光大量化股票A",
      "type": "股票型",
      "nav": 1.1762,
      "ret1w": -2.72,
      "ret1m": 1.15,
      "ret3m": -1.45,
      "ret6m": -10.79,
      "ret1y": -8.51,
      "ret2y": 0.76,
      "ret3y": 31.55
    },
    {
      "code": "970185",
      "name": "招商资管核心优势混合C",
      "type": "混合型",
      "nav": 0.9703,
      "ret1w": -2.91,
      "ret1m": 1.97,
      "ret3m": -2.48,
      "ret6m": -21.68,
      "ret1y": -30.15,
      "ret2y": -14.85,
      "ret3y": 4.94
    },
    {
      "code": "970184",
      "name": "招商资管核心优势混合A",
      "type": "混合型",
      "nav": 1.0332,
      "ret1w": -2.91,
      "ret1m": 1.97,
      "ret3m": -2.45,
      "ret6m": -21.6,
      "ret1y": -30.01,
      "ret2y": -14.52,
      "ret3y": 5.77
    },
    {
      "code": "970121",
      "name": "兴证资管金麒麟恒睿致远一年持有期混合C",
      "type": "混合型",
      "nav": 1.0247,
      "ret1w": -0.06,
      "ret1m": -0.23,
      "ret3m": -2.39,
      "ret6m": -5.54,
      "ret1y": -8.21,
      "ret2y": -5.31,
      "ret3y": 0.08
    },
    {
      "code": "970119",
      "name": "兴证资管金麒麟恒睿致远一年持有期混合A",
      "type": "混合型",
      "nav": 1.0009,
      "ret1w": -0.06,
      "ret1m": -0.22,
      "ret3m": -2.34,
      "ret6m": -5.4,
      "ret1y": -7.94,
      "ret2y": -4.74,
      "ret3y": 1.3
    },
    {
      "code": "970069",
      "name": "兴证资管金麒麟消费升级混合C",
      "type": "混合型",
      "nav": 0.6983,
      "ret1w": 0.91,
      "ret1m": 1.44,
      "ret3m": -1.77,
      "ret6m": -4.28,
      "ret1y": -5.56,
      "ret2y": -13.46,
      "ret3y": 0.3
    },
    {
      "code": "970067",
      "name": "兴证资管金麒麟消费升级混合A",
      "type": "混合型",
      "nav": 0.7169,
      "ret1w": 0.91,
      "ret1m": 1.44,
      "ret3m": -1.74,
      "ret6m": -4.16,
      "ret1y": -5.31,
      "ret2y": -13.03,
      "ret3y": 1.31
    },
    {
      "code": "959991",
      "name": "兴证资管金麒麟领先优势一年持有期混合A",
      "type": "混合型",
      "nav": 1.9928,
      "ret1w": -3.7,
      "ret1m": -2.32,
      "ret3m": -3.22,
      "ret6m": -26.38,
      "ret1y": -38.49,
      "ret2y": 3.64,
      "ret3y": 74.2
    },
    {
      "code": "952099",
      "name": "国泰海通君得鑫两年持有混合C",
      "type": "混合型",
      "nav": 2.2257,
      "ret1w": -1.6,
      "ret1m": -0.86,
      "ret3m": -4.66,
      "ret6m": -11.25,
      "ret1y": -13.77,
      "ret2y": 4.76,
      "ret3y": 43.61
    },
    {
      "code": "952035",
      "name": "国泰海通君得诚混合",
      "type": "混合型",
      "nav": 0.6763,
      "ret1w": -1.73,
      "ret1m": -1.18,
      "ret3m": -5.4,
      "ret6m": -8.99,
      "ret1y": -19.03,
      "ret2y": -16.81,
      "ret3y": -5.45
    },
    {
      "code": "952004",
      "name": "国泰海通君得明混合A",
      "type": "混合型",
      "nav": 3.7756,
      "ret1w": -2.17,
      "ret1m": -2.05,
      "ret3m": -5.2,
      "ret6m": -8.5,
      "ret1y": -15.0,
      "ret2y": 23.73,
      "ret3y": 84.19
    },
    {
      "code": "881007",
      "name": "招商资管智远成长混合C",
      "type": "混合型",
      "nav": 0.4494,
      "ret1w": -1.34,
      "ret1m": -1.38,
      "ret3m": -2.58,
      "ret6m": -10.58,
      "ret1y": -19.29,
      "ret2y": -1.38,
      "ret3y": 22.05
    },
    {
      "code": "880007",
      "name": "招商资管智远成长混合A",
      "type": "混合型",
      "nav": 0.4585,
      "ret1w": -1.33,
      "ret1m": -1.36,
      "ret3m": -2.55,
      "ret6m": -10.48,
      "ret1y": -19.12,
      "ret2y": -0.97,
      "ret3y": 23.02
    },
    {
      "code": "770001",
      "name": "德邦优化A",
      "type": "混合型",
      "nav": 1.2532,
      "ret1w": -0.54,
      "ret1m": -0.67,
      "ret3m": -0.44,
      "ret6m": -2.61,
      "ret1y": -3.1,
      "ret2y": -2.72,
      "ret3y": -0.63
    },
    {
      "code": "762001",
      "name": "国金国鑫发起A",
      "type": "混合型",
      "nav": 1.0502,
      "ret1w": 0.12,
      "ret1m": -0.05,
      "ret3m": -2.8,
      "ret6m": -6.86,
      "ret1y": -2.11,
      "ret2y": -10.25,
      "ret3y": -0.26
    },
    {
      "code": "750005",
      "name": "安信平稳增长混合发起A",
      "type": "混合型",
      "nav": 1.1539,
      "ret1w": -0.85,
      "ret1m": -1.75,
      "ret3m": -1.14,
      "ret6m": -16.63,
      "ret1y": -29.01,
      "ret2y": -23.44,
      "ret3y": -18.59
    },
    {
      "code": "750001",
      "name": "安信灵活配置混合A",
      "type": "混合型",
      "nav": 2.7172,
      "ret1w": -2.62,
      "ret1m": -1.85,
      "ret3m": -2.55,
      "ret6m": -10.77,
      "ret1y": -12.22,
      "ret2y": -2.39,
      "ret3y": 25.0
    },
    {
      "code": "740001",
      "name": "长安宏观策略混合A",
      "type": "混合型",
      "nav": 2.224,
      "ret1w": -3.72,
      "ret1m": -0.49,
      "ret3m": 0.86,
      "ret6m": -31.1,
      "ret1y": -48.72,
      "ret2y": 1.46,
      "ret3y": 78.78
    },
    {
      "code": "730002",
      "name": "方正富邦红利精选混合A",
      "type": "混合型",
      "nav": 1.5841,
      "ret1w": 0.37,
      "ret1m": -0.04,
      "ret3m": 1.66,
      "ret6m": 4.16,
      "ret1y": 8.74,
      "ret2y": 5.78,
      "ret3y": 6.17
    },
    {
      "code": "730001",
      "name": "方正富邦创新动力混合A",
      "type": "混合型",
      "nav": 0.4998,
      "ret1w": -4.76,
      "ret1m": 0.54,
      "ret3m": -10.96,
      "ret6m": -20.38,
      "ret1y": -33.98,
      "ret2y": -8.85,
      "ret3y": -17.21
    },
    {
      "code": "720001",
      "name": "财通价值动量混合A",
      "type": "混合型",
      "nav": 9.024,
      "ret1w": -5.74,
      "ret1m": -1.87,
      "ret3m": -1.22,
      "ret6m": -33.48,
      "ret1y": -41.68,
      "ret2y": 20.88,
      "ret3y": 112.43
    },
    {
      "code": "970205",
      "name": "兴证资管金麒麟兴享增利六个月持有期债券C",
      "type": "债券型",
      "nav": 1.0437,
      "ret1w": -0.21,
      "ret1m": -0.08,
      "ret3m": -0.71,
      "ret6m": -1.93,
      "ret1y": -3.66,
      "ret2y": -1.25,
      "ret3y": 1.31
    },
    {
      "code": "970204",
      "name": "兴证资管金麒麟兴享增利六个月持有期债券A",
      "type": "债券型",
      "nav": 1.0916,
      "ret1w": -0.2,
      "ret1m": -0.06,
      "ret3m": -0.69,
      "ret6m": -1.9,
      "ret1y": -3.56,
      "ret2y": -1.04,
      "ret3y": 1.94
    },
    {
      "code": "970182",
      "name": "招商资管招朝鑫中短债债券C",
      "type": "债券型",
      "nav": 1.0676,
      "ret1w": 0.0,
      "ret1m": 0.14,
      "ret3m": 0.01,
      "ret6m": 0.3,
      "ret1y": 0.55,
      "ret2y": 1.51,
      "ret3y": 2.54
    },
    {
      "code": "970170",
      "name": "兴证资管金麒麟悦享添利30天滚动持有债券C",
      "type": "债券型",
      "nav": 1.1023,
      "ret1w": 0.02,
      "ret1m": 0.1,
      "ret3m": -0.01,
      "ret6m": 0.3,
      "ret1y": 0.55,
      "ret2y": 1.5,
      "ret3y": 3.63
    },
    {
      "code": "970168",
      "name": "兴证资管金麒麟悦享添利30天滚动持有债券A",
      "type": "债券型",
      "nav": 1.1123,
      "ret1w": 0.02,
      "ret1m": 0.11,
      "ret3m": 0.01,
      "ret6m": 0.35,
      "ret1y": 0.65,
      "ret2y": 1.71,
      "ret3y": 4.06
    },
    {
      "code": "970166",
      "name": "招商资管增益添彩一个月持有期中短债债券C",
      "type": "债券型",
      "nav": 1.0791,
      "ret1w": 0.02,
      "ret1m": 0.12,
      "ret3m": 0.06,
      "ret6m": 0.27,
      "ret1y": 0.56,
      "ret2y": 1.51,
      "ret3y": 2.45
    },
    {
      "code": "970165",
      "name": "招商资管增益添彩一个月持有期中短债债券A",
      "type": "债券型",
      "nav": 1.0944,
      "ret1w": 0.02,
      "ret1m": 0.13,
      "ret3m": 0.09,
      "ret6m": 0.35,
      "ret1y": 0.7,
      "ret2y": 1.82,
      "ret3y": 3.1
    },
    {
      "code": "952320",
      "name": "国泰海通君得盈债券C",
      "type": "债券型",
      "nav": 0.9982,
      "ret1w": -0.91,
      "ret1m": 0.16,
      "ret3m": -1.37,
      "ret6m": -6.05,
      "ret1y": -8.85,
      "ret2y": -0.82,
      "ret3y": 3.4
    },
    {
      "code": "952024",
      "name": "国泰海通君得盛债券A",
      "type": "债券型",
      "nav": 1.1457,
      "ret1w": -1.3,
      "ret1m": 0.27,
      "ret3m": -1.57,
      "ret6m": -5.78,
      "ret1y": -8.88,
      "ret2y": -4.31,
      "ret3y": -1.9
    },
    {
      "code": "952020",
      "name": "国泰海通君得盈债券A",
      "type": "债券型",
      "nav": 1.0055,
      "ret1w": -0.92,
      "ret1m": 0.17,
      "ret3m": -1.34,
      "ret6m": -5.96,
      "ret1y": -8.67,
      "ret2y": -0.43,
      "ret3y": 4.23
    },
    {
      "code": "952001",
      "name": "国泰海通君得利短债A",
      "type": "债券型",
      "nav": 1.044,
      "ret1w": 0.0,
      "ret1m": 0.05,
      "ret3m": -0.13,
      "ret6m": 0.19,
      "ret1y": 0.49,
      "ret2y": 1.53,
      "ret3y": 3.22
    },
    {
      "code": "890011",
      "name": "长江聚利债券型A",
      "type": "债券型",
      "nav": 1.0947,
      "ret1w": -0.64,
      "ret1m": -0.03,
      "ret3m": -0.65,
      "ret6m": -5.57,
      "ret1y": -9.6,
      "ret2y": -6.89,
      "ret3y": -0.85
    },
    {
      "code": "890005",
      "name": "长江尊利债券A",
      "type": "债券型",
      "nav": 1.1976,
      "ret1w": -0.06,
      "ret1m": -0.08,
      "ret3m": -0.63,
      "ret6m": -1.55,
      "ret1y": -2.21,
      "ret2y": 0.79,
      "ret3y": 9.09
    },
    {
      "code": "881013",
      "name": "招商资管智远增利债券C",
      "type": "债券型",
      "nav": 1.1169,
      "ret1w": -0.32,
      "ret1m": 0.24,
      "ret3m": -0.32,
      "ret6m": -1.59,
      "ret1y": -3.06,
      "ret2y": 0.74,
      "ret3y": 6.64
    },
    {
      "code": "881012",
      "name": "招商资管智远增利债券A",
      "type": "债券型",
      "nav": 1.1882,
      "ret1w": -0.31,
      "ret1m": 0.25,
      "ret3m": -0.29,
      "ret6m": -1.48,
      "ret1y": -2.85,
      "ret2y": 1.15,
      "ret3y": 7.53
    },
    {
      "code": "539002",
      "name": "建信新兴市场混合(QDII)A",
      "type": "QDII",
      "nav": 1.875,
      "ret1w": 4.22,
      "ret1m": null,
      "ret3m": -8.31,
      "ret6m": -19.53,
      "ret1y": -32.21,
      "ret2y": 32.04,
      "ret3y": 87.88
    },
    {
      "code": "519696",
      "name": "交银环球精选混合(QDII)A",
      "type": "QDII",
      "nav": 2.8595,
      "ret1w": 0.18,
      "ret1m": 3.07,
      "ret3m": -1.84,
      "ret6m": -4.49,
      "ret1y": -3.11,
      "ret2y": 1.89,
      "ret3y": 22.42
    },
    {
      "code": "519601",
      "name": "海富通中国海外混合",
      "type": "QDII",
      "nav": 1.5916,
      "ret1w": -0.56,
      "ret1m": 2.02,
      "ret3m": -2.92,
      "ret6m": -15.52,
      "ret1y": -25.29,
      "ret2y": -10.44,
      "ret3y": 15.51
    },
    {
      "code": "501312",
      "name": "华宝海外科技股票(QDII-LOF)A",
      "type": "QDII",
      "nav": 2.1475,
      "ret1w": 0.67,
      "ret1m": 9.37,
      "ret3m": -5.05,
      "ret6m": -10.78,
      "ret1y": -10.96,
      "ret2y": 4.81,
      "ret3y": 27.97
    },
    {
      "code": "501300",
      "name": "海富通全球收益债券人民币",
      "type": "QDII",
      "nav": 0.9191,
      "ret1w": -0.13,
      "ret1m": -0.98,
      "ret3m": -0.39,
      "ret6m": -1.74,
      "ret1y": -2.48,
      "ret2y": -6.07,
      "ret3y": -3.98
    },
    {
      "code": "501226",
      "name": "长城全球新能源车股票发起式(QDII)A",
      "type": "QDII",
      "nav": 2.1699,
      "ret1w": 0.42,
      "ret1m": 5.53,
      "ret3m": -6.55,
      "ret6m": -16.11,
      "ret1y": -27.33,
      "ret2y": 11.68,
      "ret3y": 47.45
    },
    {
      "code": "486002",
      "name": "工银全球精选股票(QDII)",
      "type": "QDII",
      "nav": 4.293,
      "ret1w": -0.16,
      "ret1m": 3.0,
      "ret3m": -2.1,
      "ret6m": -7.4,
      "ret1y": -8.21,
      "ret2y": -3.51,
      "ret3y": 5.87
    },
    {
      "code": "460010",
      "name": "华泰柏瑞亚洲领导企业混合",
      "type": "QDII",
      "nav": 0.769,
      "ret1w": 1.59,
      "ret1m": 12.43,
      "ret3m": 2.26,
      "ret6m": -20.15,
      "ret1y": -16.59,
      "ret2y": -31.03,
      "ret3y": -17.49
    },
    {
      "code": "457001",
      "name": "国富亚洲机会股票(QDII)A",
      "type": "QDII",
      "nav": 2.2764,
      "ret1w": 3.22,
      "ret1m": 14.11,
      "ret3m": -4.47,
      "ret6m": -18.48,
      "ret1y": -29.21,
      "ret2y": 31.81,
      "ret3y": 95.6
    },
    {
      "code": "378546",
      "name": "摩根全球天然资源混合(QDII)A",
      "type": "QDII",
      "nav": 1.4398,
      "ret1w": 0.06,
      "ret1m": 5.39,
      "ret3m": -4.97,
      "ret6m": -12.2,
      "ret1y": -6.92,
      "ret2y": 10.86,
      "ret3y": 38.12
    },
    {
      "code": "378006",
      "name": "摩根全球新兴市场混合(QDII)A",
      "type": "QDII",
      "nav": 1.5274,
      "ret1w": 0.24,
      "ret1m": 5.39,
      "ret3m": -3.35,
      "ret6m": -11.91,
      "ret1y": -13.06,
      "ret2y": 7.2,
      "ret3y": 36.2
    },
    {
      "code": "377016",
      "name": "摩根亚太优势混合(QDII)A",
      "type": "QDII",
      "nav": 1.1654,
      "ret1w": 1.05,
      "ret1m": 6.49,
      "ret3m": -1.34,
      "ret6m": -11.61,
      "ret1y": -17.27,
      "ret2y": -0.04,
      "ret3y": 18.62
    },
    {
      "code": "320017",
      "name": "诺安全球收益不动产(QDII)A",
      "type": "QDII",
      "nav": 1.285,
      "ret1w": 0.23,
      "ret1m": 0.31,
      "ret3m": 0.55,
      "ret6m": -1.15,
      "ret1y": -0.54,
      "ret2y": 5.07,
      "ret3y": -9.12
    },
    {
      "code": "320013",
      "name": "诺安全球黄金(QDII-FOF)A",
      "type": "QDII",
      "nav": 1.784,
      "ret1w": 2.29,
      "ret1m": 4.39,
      "ret3m": -4.55,
      "ret6m": -16.75,
      "ret1y": -16.75,
      "ret2y": -15.85,
      "ret3y": 25.22
    },
    {
      "code": "270023",
      "name": "广发全球精选股票(QDII)人民币A",
      "type": "QDII",
      "nav": 5.201,
      "ret1w": 1.06,
      "ret1m": 6.76,
      "ret3m": -4.21,
      "ret6m": -16.05,
      "ret1y": -25.3,
      "ret2y": 11.69,
      "ret3y": 31.91
    },
    {
      "code": "952303",
      "name": "国泰海通中债1-3年政金债C",
      "type": "指数型",
      "nav": 1.0134,
      "ret1w": 0.0,
      "ret1m": 0.16,
      "ret3m": -0.09,
      "ret6m": 0.53,
      "ret1y": 0.89,
      "ret2y": 2.68,
      "ret3y": 3.45
    },
    {
      "code": "952003",
      "name": "国泰海通中债1-3年政金债A",
      "type": "指数型",
      "nav": 1.0011,
      "ret1w": 0.01,
      "ret1m": 0.16,
      "ret3m": -0.09,
      "ret6m": 0.56,
      "ret1y": 0.9,
      "ret2y": 2.74,
      "ret3y": 3.61
    },
    {
      "code": "740101",
      "name": "长安沪深300非周期A",
      "type": "指数型",
      "nav": 1.201,
      "ret1w": -1.64,
      "ret1m": -1.4,
      "ret3m": -2.6,
      "ret6m": -13.97,
      "ret1y": -23.79,
      "ret2y": -14.64,
      "ret3y": -1.15
    },
    {
      "code": "700002",
      "name": "平安深证300指数增强",
      "type": "指数型",
      "nav": 2.204,
      "ret1w": -2.95,
      "ret1m": -0.9,
      "ret3m": -4.92,
      "ret6m": -20.58,
      "ret1y": -28.67,
      "ret2y": -15.91,
      "ret3y": 4.55
    },
    {
      "code": "690008",
      "name": "民生中证内地资源主题指数A",
      "type": "指数型",
      "nav": 1.3518,
      "ret1w": -2.9,
      "ret1m": -1.3,
      "ret3m": -9.06,
      "ret6m": -19.52,
      "ret1y": -21.55,
      "ret2y": -11.4,
      "ret3y": 26.45
    },
    {
      "code": "673101",
      "name": "西部利得沪深300指数增强C",
      "type": "指数型",
      "nav": 1.8215,
      "ret1w": -1.54,
      "ret1m": -1.04,
      "ret3m": -3.24,
      "ret6m": -14.18,
      "ret1y": -17.61,
      "ret2y": -6.35,
      "ret3y": 6.99
    },
    {
      "code": "673100",
      "name": "西部利得沪深300指数增强A",
      "type": "指数型",
      "nav": 1.8756,
      "ret1w": -1.54,
      "ret1m": -1.03,
      "ret3m": -3.2,
      "ret6m": -14.09,
      "ret1y": -17.44,
      "ret2y": -5.98,
      "ret3y": 7.86
    },
    {
      "code": "660011",
      "name": "农银中证500指数A",
      "type": "指数型",
      "nav": 1.6719,
      "ret1w": -2.6,
      "ret1m": 1.55,
      "ret3m": -2.94,
      "ret6m": -15.39,
      "ret1y": -21.99,
      "ret2y": -7.43,
      "ret3y": 10.19
    },
    {
      "code": "660008",
      "name": "农银沪深300指数A",
      "type": "指数型",
      "nav": 1.5797,
      "ret1w": -1.27,
      "ret1m": -1.34,
      "ret3m": -2.21,
      "ret6m": -11.08,
      "ret1y": -16.69,
      "ret2y": -9.99,
      "ret3y": 4.69
    },
    {
      "code": "590007",
      "name": "中邮中证500指数增强A",
      "type": "指数型",
      "nav": 1.416,
      "ret1w": -2.4,
      "ret1m": 0.9,
      "ret3m": -3.84,
      "ret6m": -10.14,
      "ret1y": -12.96,
      "ret2y": -2.89,
      "ret3y": 19.34
    },
    {
      "code": "585001",
      "name": "东吴中证新兴指数",
      "type": "指数型",
      "nav": 1.4878,
      "ret1w": -3.01,
      "ret1m": -2.5,
      "ret3m": -3.93,
      "ret6m": -21.95,
      "ret1y": -33.93,
      "ret2y": -15.95,
      "ret3y": 8.67
    },
    {
      "code": "540012",
      "name": "汇丰晋信恒生龙头指数A",
      "type": "指数型",
      "nav": 1.9955,
      "ret1w": -0.55,
      "ret1m": -1.64,
      "ret3m": -2.27,
      "ret6m": -8.24,
      "ret1y": -6.21,
      "ret2y": -8.95,
      "ret3y": 6.3
    },
    {
      "code": "539003",
      "name": "建信富时100指数(QDII)A人民币",
      "type": "指数型",
      "nav": 1.4795,
      "ret1w": -0.11,
      "ret1m": 2.03,
      "ret3m": 0.18,
      "ret6m": -2.94,
      "ret1y": 1.31,
      "ret2y": 6.58,
      "ret3y": 26.71
    },
    {
      "code": "539001",
      "name": "建信纳斯达克100指数(QDII)A人民币",
      "type": "指数型",
      "nav": 3.2188,
      "ret1w": 0.88,
      "ret1m": null,
      "ret3m": -1.79,
      "ret6m": -6.55,
      "ret1y": -10.07,
      "ret2y": 1.9,
      "ret3y": 18.27
    },
    {
      "code": "530018",
      "name": "建信深证100指数增强",
      "type": "指数型",
      "nav": 2.1571,
      "ret1w": -2.35,
      "ret1m": -2.31,
      "ret3m": -5.47,
      "ret6m": -20.23,
      "ret1y": -30.77,
      "ret2y": -17.58,
      "ret3y": 2.83
    },
    {
      "code": "970195",
      "name": "兴证资管金麒麟3个月(FOF)C",
      "type": "XZZGJQL3GYFOFC",
      "nav": 0.9609,
      "ret1w": 0.51,
      "ret1m": 8.17,
      "ret3m": 0.65,
      "ret6m": -17.65,
      "ret1y": -25.34,
      "ret2y": -12.0,
      "ret3y": 8.85
    },
    {
      "code": "970194",
      "name": "兴证资管金麒麟3个月(FOF)A",
      "type": "XZZGJQL3GYFOFA",
      "nav": 0.9645,
      "ret1w": 0.52,
      "ret1m": 8.19,
      "ret3m": 0.67,
      "ret6m": -17.47,
      "ret1y": -25.13,
      "ret2y": -11.9,
      "ret3y": 8.53
    },
    {
      "code": "952313",
      "name": "国泰海通君得益三个月持有混合(FOF)C",
      "type": "GTHTJDYSGYCYHHFOFC",
      "nav": 1.2159,
      "ret1w": -0.19,
      "ret1m": 5.26,
      "ret3m": 2.22,
      "ret6m": -12.55,
      "ret1y": -22.17,
      "ret2y": -10.52,
      "ret3y": 6.57
    },
    {
      "code": "952013",
      "name": "国泰海通君得益三个月持有混合(FOF)A",
      "type": "GTHTJDYSGYCYHHFOFA",
      "nav": 1.245,
      "ret1w": -0.18,
      "ret1m": 5.28,
      "ret3m": 2.26,
      "ret6m": -12.46,
      "ret1y": -22.01,
      "ret2y": -10.15,
      "ret3y": 7.43
    },
    {
      "code": "890008",
      "name": "长江智选3个月持有混合(FOF)A",
      "type": "CJZX3GYCYHHFOFA",
      "nav": 1.754,
      "ret1w": -0.75,
      "ret1m": 16.89,
      "ret3m": 5.63,
      "ret6m": -11.95,
      "ret1y": -25.49,
      "ret2y": -5.68,
      "ret3y": 21.69
    },
    {
      "code": "881011",
      "name": "招商资管睿丰三个月持有期债券C",
      "type": "ZSZGRFSGYCYQZQC",
      "nav": 1.1517,
      "ret1w": -0.15,
      "ret1m": 0.21,
      "ret3m": -0.6,
      "ret6m": -1.01,
      "ret1y": -1.51,
      "ret2y": 0.69,
      "ret3y": 4.14
    },
    {
      "code": "881010",
      "name": "招商资管睿丰三个月持有期债券A",
      "type": "ZSZGRFSGYCYQZQA",
      "nav": 1.1722,
      "ret1w": -0.15,
      "ret1m": 0.21,
      "ret3m": -0.58,
      "ret6m": -0.95,
      "ret1y": -1.35,
      "ret2y": 0.99,
      "ret3y": 4.77
    },
    {
      "code": "880002",
      "name": "招商资管招朝鑫中短债债券A",
      "type": "ZSZGZCXZDZZQA",
      "nav": 1.0885,
      "ret1w": 0.0,
      "ret1m": 0.15,
      "ret3m": 0.04,
      "ret6m": 0.39,
      "ret1y": 0.69,
      "ret2y": 1.81,
      "ret3y": 3.13
    },
    {
      "code": "750003",
      "name": "安信目标收益债券C",
      "type": "AXMBSYZQC",
      "nav": 1.4103,
      "ret1w": 0.01,
      "ret1m": 0.21,
      "ret3m": -0.11,
      "ret6m": 0.02,
      "ret1y": 0.06,
      "ret2y": 0.53,
      "ret3y": 3.81
    },
    {
      "code": "750002",
      "name": "安信目标收益债券A",
      "type": "AXMBSYZQA",
      "nav": 1.4641,
      "ret1w": 0.01,
      "ret1m": 0.22,
      "ret3m": -0.08,
      "ret6m": 0.13,
      "ret1y": 0.26,
      "ret2y": 0.94,
      "ret3y": 4.65
    },
    {
      "code": "720003",
      "name": "财通收益增强债券A",
      "type": "CTSYZQZQA",
      "nav": 1.8313,
      "ret1w": -2.33,
      "ret1m": -0.2,
      "ret3m": -2.86,
      "ret6m": -11.51,
      "ret1y": -13.08,
      "ret2y": 6.64,
      "ret3y": 28.68
    },
    {
      "code": "720002",
      "name": "财通可转债债券A",
      "type": "CTKZZZQA",
      "nav": 0.9735,
      "ret1w": -2.92,
      "ret1m": 0.5,
      "ret3m": -5.33,
      "ret6m": -20.8,
      "ret1y": -22.55,
      "ret2y": -14.06,
      "ret3y": 3.84
    }
  ],
  "fundHistories": {
    "671030": [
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
      }
    ],
    "580008": [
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
      }
    ],
    "540010": [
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
      }
    ],
    "540009": [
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
      }
    ],
    "540008": [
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
      }
    ],
    "540007": [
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
      }
    ],
    "540006": [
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
      }
    ],
    "519975": [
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
      }
    ],
    "519965": [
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
      }
    ],
    "519935": [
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
      }
    ],
    "519714": [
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
      }
    ],
    "519673": [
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
      }
    ],
    "519606": [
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
      }
    ],
    "519193": [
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
      }
    ],
    "501219": [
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
      }
    ],
    "501201": [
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
      }
    ],
    "450009": [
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
      }
    ],
    "399011": [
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
      }
    ],
    "376510": [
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
      }
    ],
    "360001": [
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
      }
    ],
    "970185": [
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
      }
    ],
    "970184": [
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
      }
    ],
    "970121": [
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
      }
    ],
    "970119": [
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
      }
    ],
    "970069": [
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
      }
    ],
    "970067": [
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
      }
    ],
    "959991": [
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
      }
    ],
    "952099": [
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
      }
    ],
    "952035": [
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
      }
    ],
    "952004": [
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
      }
    ],
    "881007": [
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
      }
    ],
    "880007": [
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
      }
    ],
    "770001": [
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
      }
    ],
    "762001": [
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
      }
    ],
    "750005": [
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
      }
    ],
    "750001": [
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
      }
    ],
    "740001": [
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
      }
    ],
    "730002": [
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
      }
    ],
    "730001": [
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
      }
    ],
    "720001": [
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
      }
    ]
  },
  "fundPremium": [
    {
      "code": "671030",
      "name": "西部利得事件驱动股票A",
      "type": "股票型",
      "discount": -0.23,
      "nav": 3.8701,
      "price": 3.8701,
      "signal": "正常"
    },
    {
      "code": "580008",
      "name": "东吴新产业精选股票A",
      "type": "股票型",
      "discount": 0.2,
      "nav": 2.7487,
      "price": 2.7487,
      "signal": "正常"
    },
    {
      "code": "540010",
      "name": "汇丰晋信科技先锋股票",
      "type": "股票型",
      "discount": -0.03,
      "nav": 3.4916,
      "price": 3.4916,
      "signal": "正常"
    },
    {
      "code": "540009",
      "name": "汇丰晋信消费红利股票",
      "type": "股票型",
      "discount": -0.12,
      "nav": 0.7786,
      "price": 0.7786,
      "signal": "正常"
    },
    {
      "code": "540008",
      "name": "汇丰晋信低碳先锋股票A",
      "type": "股票型",
      "discount": 0.16,
      "nav": 1.7573,
      "price": 1.7573,
      "signal": "正常"
    },
    {
      "code": "540007",
      "name": "汇丰晋信中小盘股票",
      "type": "股票型",
      "discount": 0.09,
      "nav": 2.3804,
      "price": 2.3804,
      "signal": "正常"
    },
    {
      "code": "540006",
      "name": "汇丰晋信大盘股票A",
      "type": "股票型",
      "discount": 0.16,
      "nav": 5.1452,
      "price": 5.1452,
      "signal": "正常"
    },
    {
      "code": "519975",
      "name": "长信量化中小盘股票A",
      "type": "股票型",
      "discount": -0.07,
      "nav": 1.599,
      "price": 1.599,
      "signal": "正常"
    },
    {
      "code": "519965",
      "name": "长信量化多策略股票A",
      "type": "股票型",
      "discount": 0.0,
      "nav": 1.1066,
      "price": 1.1066,
      "signal": "正常"
    },
    {
      "code": "519935",
      "name": "长信创新驱动股票A",
      "type": "股票型",
      "discount": 0.02,
      "nav": 2.49,
      "price": 2.49,
      "signal": "正常"
    },
    {
      "code": "519714",
      "name": "交银消费新驱动股票A",
      "type": "股票型",
      "discount": -0.13,
      "nav": 1.185,
      "price": 1.185,
      "signal": "正常"
    },
    {
      "code": "519673",
      "name": "银河康乐股票A",
      "type": "股票型",
      "discount": 0.06,
      "nav": 2.028,
      "price": 2.028,
      "signal": "正常"
    },
    {
      "code": "519606",
      "name": "国泰金鑫股票A",
      "type": "股票型",
      "discount": -0.26,
      "nav": 1.3456,
      "price": 1.3456,
      "signal": "正常"
    },
    {
      "code": "519193",
      "name": "万家消费成长A",
      "type": "股票型",
      "discount": -0.07,
      "nav": 1.8945,
      "price": 1.8945,
      "signal": "正常"
    },
    {
      "code": "501219",
      "name": "华夏智胜先锋股票(LOF)A",
      "type": "股票型",
      "discount": -0.1,
      "nav": 1.3964,
      "price": 1.3964,
      "signal": "正常"
    },
    {
      "code": "501201",
      "name": "红土创新科技创新股票(LOF)A",
      "type": "股票型",
      "discount": -0.21,
      "nav": 1.4569,
      "price": 1.4569,
      "signal": "正常"
    },
    {
      "code": "450009",
      "name": "国富中小盘股票A",
      "type": "股票型",
      "discount": -0.0,
      "nav": 2.5604,
      "price": 2.5604,
      "signal": "正常"
    },
    {
      "code": "399011",
      "name": "中海医疗保健主题股票A",
      "type": "股票型",
      "discount": 0.02,
      "nav": 0.905,
      "price": 0.905,
      "signal": "正常"
    },
    {
      "code": "376510",
      "name": "摩根大盘蓝筹股票A",
      "type": "股票型",
      "discount": -0.07,
      "nav": 2.4466,
      "price": 2.4466,
      "signal": "正常"
    },
    {
      "code": "360001",
      "name": "光大量化股票A",
      "type": "股票型",
      "discount": -0.06,
      "nav": 1.1762,
      "price": 1.1762,
      "signal": "正常"
    }
  ],
  "fundRiskMetrics": [
    {
      "code": "671030",
      "name": "西部利得事件驱动股票A",
      "type": "股票型",
      "maxDrawdown": 6.79,
      "sharpe": -2.46,
      "calmar": -2.46
    },
    {
      "code": "580008",
      "name": "东吴新产业精选股票A",
      "type": "股票型",
      "maxDrawdown": 5.85,
      "sharpe": -5.14,
      "calmar": -5.14
    },
    {
      "code": "540010",
      "name": "汇丰晋信科技先锋股票",
      "type": "股票型",
      "maxDrawdown": 0.8,
      "sharpe": -7.93,
      "calmar": -7.93
    },
    {
      "code": "540009",
      "name": "汇丰晋信消费红利股票",
      "type": "股票型",
      "maxDrawdown": 3.56,
      "sharpe": 2.17,
      "calmar": 2.17
    },
    {
      "code": "540008",
      "name": "汇丰晋信低碳先锋股票A",
      "type": "股票型",
      "maxDrawdown": 4.65,
      "sharpe": -3.58,
      "calmar": -3.58
    },
    {
      "code": "540007",
      "name": "汇丰晋信中小盘股票",
      "type": "股票型",
      "maxDrawdown": 2.55,
      "sharpe": -3.04,
      "calmar": -3.04
    },
    {
      "code": "540006",
      "name": "汇丰晋信大盘股票A",
      "type": "股票型",
      "maxDrawdown": 4.88,
      "sharpe": -0.6,
      "calmar": -0.6
    },
    {
      "code": "519975",
      "name": "长信量化中小盘股票A",
      "type": "股票型",
      "maxDrawdown": 2.1,
      "sharpe": -3.18,
      "calmar": -3.18
    },
    {
      "code": "519965",
      "name": "长信量化多策略股票A",
      "type": "股票型",
      "maxDrawdown": 0.12,
      "sharpe": -4.19,
      "calmar": -4.19
    },
    {
      "code": "519935",
      "name": "长信创新驱动股票A",
      "type": "股票型",
      "maxDrawdown": 0.6,
      "sharpe": -5.56,
      "calmar": -5.56
    },
    {
      "code": "519714",
      "name": "交银消费新驱动股票A",
      "type": "股票型",
      "maxDrawdown": 3.76,
      "sharpe": 1.64,
      "calmar": 1.64
    },
    {
      "code": "519673",
      "name": "银河康乐股票A",
      "type": "股票型",
      "maxDrawdown": 1.75,
      "sharpe": -1.82,
      "calmar": -1.82
    },
    {
      "code": "519606",
      "name": "国泰金鑫股票A",
      "type": "股票型",
      "maxDrawdown": 7.92,
      "sharpe": -4.78,
      "calmar": -4.78
    },
    {
      "code": "519193",
      "name": "万家消费成长A",
      "type": "股票型",
      "maxDrawdown": 2.01,
      "sharpe": 0.64,
      "calmar": 0.64
    },
    {
      "code": "501219",
      "name": "华夏智胜先锋股票(LOF)A",
      "type": "股票型",
      "maxDrawdown": 2.94,
      "sharpe": -2.92,
      "calmar": -2.92
    },
    {
      "code": "501201",
      "name": "红土创新科技创新股票(LOF)A",
      "type": "股票型",
      "maxDrawdown": 6.44,
      "sharpe": -5.45,
      "calmar": -5.45
    },
    {
      "code": "450009",
      "name": "国富中小盘股票A",
      "type": "股票型",
      "maxDrawdown": 0.14,
      "sharpe": -0.23,
      "calmar": -0.23
    },
    {
      "code": "399011",
      "name": "中海医疗保健主题股票A",
      "type": "股票型",
      "maxDrawdown": 0.66,
      "sharpe": 0.63,
      "calmar": 0.63
    },
    {
      "code": "376510",
      "name": "摩根大盘蓝筹股票A",
      "type": "股票型",
      "maxDrawdown": 2.04,
      "sharpe": 1.03,
      "calmar": 1.03
    },
    {
      "code": "360001",
      "name": "光大量化股票A",
      "type": "股票型",
      "maxDrawdown": 1.72,
      "sharpe": -1.38,
      "calmar": -1.38
    }
  ],
  "news": [
    {
      "title": "已有495家公司完成董秘整改止付追索高管薪酬超1亿元◎记者梁银妍近日，中国证监会有关部门负责人就新一轮上市公司治理专项行动进展情况答记者问时表示，截至目前，违规占用资金已较峰值减少98%。下一步，证监会将保持整治违规占用担保高压态势，坚决遏制增量、化解存量、分类处置、从严追责，并积极配合有关部门推动背信损害上市公司利益罪相关司法解释出台。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "01:40",
      "impact": "neutral"
    },
    {
      "title": "◎记者于祥明2026年，“六张网”建设为细分市场释放新机遇，政策蓝图带来的红利实实在在落进上市公司的合同账本上，也助推基建上市公司迎来估值重塑。近日，中国建筑、中国中铁、中国电建、中国能建、中国中冶、中国交建等多家基建类上市公司纷纷表态，“六张网”建设投资不仅是“量的增长”，更是“质的提升”。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "01:39",
      "impact": "neutral"
    },
    {
      "title": "■刘萌商务部最新数据显示，1月份至10月份，我国服务进出口总额63993.9亿元，同比增长8.7%。在这份成绩单中，一项结构性变化值得关注：运输服务进出口14531.1亿元，同比增长36.9%，成为我国服务进出口规模第二大领域。其中，运输服务出口5419.3亿元，同比增长31.5%；运输服务进口9111.8亿元，同比增长40.3%。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "01:06",
      "impact": "neutral"
    },
    {
      "title": "本报记者田鹏近年来，中国证监会围绕资本市场防风险、强监管、促高质量发展工作主线，坚持“惩防治”并举，“行民刑”协同，将内幕交易作为严厉打击的重点，切实维护市场交易秩序，保护投资者合法权益。12月份以来，A股市场掀起一轮公司章程修订热潮。万得数据显示，截至目前，月内已有65家公司围绕内幕信息管理与交易防范作出调整。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "01:06",
      "impact": "neutral"
    },
    {
      "title": "编者按：2026年是“十五五”开局之年，我国经济稳中求进，稳中向好，在全球主要经济体中表现突出，为实现全年发展目标任务奠定坚实基础。虽然外部环境仍有不确定性，经济运行中的一些结构性矛盾仍需持续破解，但支撑经济向好的积极因素正在累积。今日起，本报推出系列报道，从具体变化中观察全年经济走势，从政策实践中探寻发展动能。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "01:06",
      "impact": "neutral"
    },
    {
      "title": "本报记者杜雨萌国家能源局12月6日发布数据显示，截至2026年10月底，我国海上风电累计装机容量达到5127万千瓦，新增装机容量和累计装机容量连续5年位居全球首位，累计装机占全球比重已超过一半。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "01:06",
      "impact": "neutral"
    },
    {
      "title": "本报记者孟珂12月5日，中国物流与采购联合会与中储发展股份有限公司联合调查发布数据显示，2026年11月份中国仓储指数为51.4%，较10月份回升1.6个百分点。中国物流信息中心分析师董昱对《证券日报》记者表示，2026年11月份中国仓储指数时隔三个月重回扩张区间。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "01:06",
      "impact": "neutral"
    },
    {
      "title": "近日，2026装备制造业发展大会在苏州举行。中国证券报·中证金牛座记者在展区看到，徐工集团展示的XE215EV纯电动挖掘机搭载423kWh电池，续航6至8小时。“这款车现在技术已经比较稳定了，主要用在市政施工和港口作业。”徐工集团展台工作人员向记者介绍。此外，中国重汽高效能重卡、潍柴AI飞轮智能装配单元等前沿装备集中亮相，展现了装备制造业在电动化、智能化与绿色工艺上的落地成果。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "22:40",
      "impact": "neutral"
    },
    {
      "title": "临近年末，存款市场正上演一场方向相反的定价变奏。一边是天津银行、辽宁振兴银行等机构密集下调挂牌利率，部分长期限存款利率已与国有大行看齐；另一边，昆明官渡沪农商村镇银行等机构逆势上调三年期挂牌利率30个基点。一降一升之间，延续多年的中小银行揽储逻辑正在松动，存款定价从整齐划一的下行转向基于自身负债状况的差异化选择。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "21:39",
      "impact": "neutral"
    },
    {
      "title": "中经记者孙丽朝北京报道广西近日发布新规，在国家规定婚假基础上增加婚假15天。目前，全国已有20多个省区市完成婚假延长的地方立法或政策修订，山西、甘肃以30天居首，河南、四川、黑龙江在叠加婚检奖励后可达25至28天。在各省级层面推进的同时，部分地市也在加码。2026年10月，湖北恩施州出台新政策：婚假15天，夫妻双方参加婚前医学检查的，增加婚假3天。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "21:37",
      "impact": "neutral"
    }
  ],
  "sentimentIndex": {
    "score": 42,
    "label": "中性",
    "upDownRatio": "1,080/2,460",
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
