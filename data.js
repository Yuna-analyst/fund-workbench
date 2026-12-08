// 基金分析工作台 - 数据层
// 数据源: 腾讯行情 + 东方财富公开API
// 自动生成于 2026-12-08 21:52:29
// 交易日数据, 仅供参考
window.fundData = {
  "updateTime": "2026-12-08 21:52 · 收市",
  "marketStatus": "closed",
  "dataSource": "腾讯行情 + 东方财富",
  "tradingDate": "2026-12-08",
  "indices": [
    {
      "name": "上证指数",
      "code": "000001",
      "value": 3639.59,
      "change": 38.97,
      "changePct": "+1.08%",
      "high": 3644.41,
      "low": 3583.17,
      "volume": 463646977.0,
      "amount": 743141960000.0
    },
    {
      "name": "深证成指",
      "code": "399001",
      "value": 10768.18,
      "change": 168.94,
      "changePct": "+1.59%",
      "high": 10823.07,
      "low": 10502.2,
      "volume": 581076290.0,
      "amount": 814598760000.0
    },
    {
      "name": "创业板指",
      "code": "399006",
      "value": 2335.84,
      "change": 34.77,
      "changePct": "+1.51%",
      "high": 2361.26,
      "low": 2268.19,
      "volume": 158804374.0,
      "amount": 361319230000.0
    },
    {
      "name": "科创50",
      "code": "000688",
      "value": 1366.16,
      "change": 37.79,
      "changePct": "+2.84%",
      "high": 1385.77,
      "low": 1299.5,
      "volume": 9840840.0,
      "amount": 101786750000.0
    },
    {
      "name": "沪深300",
      "code": "000300",
      "value": 4013.84,
      "change": 19.73,
      "changePct": "+0.49%",
      "high": 4025.92,
      "low": 3969.47,
      "volume": 174472626.0,
      "amount": 397348680000.0
    },
    {
      "name": "中证500",
      "code": "000905",
      "value": 6523.39,
      "change": 168.45,
      "changePct": "+2.65%",
      "high": 6546.73,
      "low": 6307.75,
      "volume": 149700422.0,
      "amount": 298812630000.0
    }
  ],
  "marketKPIs": {
    "totalAmount": {
      "val": "2.72万亿",
      "label": "成交额",
      "rawAmount": 2717008010000.0,
      "change": ""
    },
    "upDown": {
      "val": "4,354/822",
      "label": "涨/跌家数",
      "rawUp": 4354,
      "rawDown": 822,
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
    "totalInflow": 21.93,
    "totalOutflow": 0,
    "netFlow": 21.93,
    "netFlowTrend": [
      4.39,
      8.77,
      13.16,
      17.54,
      21.93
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
      "inflow": 7.4,
      "pct": 2.74
    },
    {
      "name": "半导体",
      "inflow": 3.83,
      "pct": 3.25
    },
    {
      "name": "芯片",
      "inflow": 1.8,
      "pct": 3.1
    },
    {
      "name": "煤炭",
      "inflow": 1.8,
      "pct": 2.28
    },
    {
      "name": "有色",
      "inflow": 1.68,
      "pct": 3.88
    },
    {
      "name": "5G",
      "inflow": 1.68,
      "pct": 2.73
    },
    {
      "name": "军工",
      "inflow": 1.22,
      "pct": 4.15
    },
    {
      "name": "创新药",
      "inflow": 1.12,
      "pct": 1.77
    },
    {
      "name": "医疗",
      "inflow": 0.89,
      "pct": 1.2
    },
    {
      "name": "人工智能",
      "inflow": 0.51,
      "pct": 1.69
    },
    {
      "name": "传媒",
      "inflow": 0.49,
      "pct": 2.72
    },
    {
      "name": "地产",
      "inflow": 0.38,
      "pct": 2.76
    },
    {
      "name": "云计算",
      "inflow": 0.38,
      "pct": 2.61
    },
    {
      "name": "光伏",
      "inflow": 0.33,
      "pct": 1.88
    },
    {
      "name": "新能源",
      "inflow": 0.27,
      "pct": 1.44
    },
    {
      "name": "游戏",
      "inflow": 0.15,
      "pct": 2.71
    },
    {
      "name": "电子",
      "inflow": 0.14,
      "pct": 2.77
    },
    {
      "name": "钢铁",
      "inflow": 0.13,
      "pct": 1.92
    },
    {
      "name": "农业",
      "inflow": 0.13,
      "pct": 1.83
    },
    {
      "name": "计算机",
      "inflow": 0.07,
      "pct": 1.8
    }
  ],
  "sectors": [
    {
      "name": "军工",
      "code": "512660",
      "price": 0.978,
      "changePct": 4.15,
      "change": 0.039,
      "turnover": 4.07
    },
    {
      "name": "有色",
      "code": "512400",
      "price": 1.339,
      "changePct": 3.88,
      "change": 0.05,
      "turnover": 5.59
    },
    {
      "name": "半导体",
      "code": "512480",
      "price": 0.825,
      "changePct": 3.25,
      "change": 0.026,
      "turnover": 12.78
    },
    {
      "name": "芯片",
      "code": "159995",
      "price": 0.899,
      "changePct": 3.1,
      "change": 0.027,
      "turnover": 6.0
    },
    {
      "name": "电子",
      "code": "515260",
      "price": 0.631,
      "changePct": 2.77,
      "change": 0.017,
      "turnover": 0.48
    },
    {
      "name": "地产",
      "code": "512200",
      "price": 1.081,
      "changePct": 2.76,
      "change": 0.029,
      "turnover": 1.28
    },
    {
      "name": "通信",
      "code": "515880",
      "price": 0.412,
      "changePct": 2.74,
      "change": 0.011,
      "turnover": 24.68
    },
    {
      "name": "5G",
      "code": "515050",
      "price": 0.64,
      "changePct": 2.73,
      "change": 0.017,
      "turnover": 5.61
    },
    {
      "name": "传媒",
      "code": "512980",
      "price": 0.754,
      "changePct": 2.72,
      "change": 0.02,
      "turnover": 1.62
    },
    {
      "name": "游戏",
      "code": "516010",
      "price": 0.909,
      "changePct": 2.71,
      "change": 0.024,
      "turnover": 0.51
    },
    {
      "name": "云计算",
      "code": "516510",
      "price": 1.454,
      "changePct": 2.61,
      "change": 0.037,
      "turnover": 1.26
    },
    {
      "name": "煤炭",
      "code": "515220",
      "price": 1.167,
      "changePct": 2.28,
      "change": 0.026,
      "turnover": 5.99
    },
    {
      "name": "钢铁",
      "code": "515210",
      "price": 1.008,
      "changePct": 1.92,
      "change": 0.019,
      "turnover": 0.44
    },
    {
      "name": "光伏",
      "code": "515790",
      "price": 0.651,
      "changePct": 1.88,
      "change": 0.012,
      "turnover": 1.11
    },
    {
      "name": "农业",
      "code": "159825",
      "price": 0.723,
      "changePct": 1.83,
      "change": 0.013,
      "turnover": 0.42
    },
    {
      "name": "计算机",
      "code": "512720",
      "price": 1.017,
      "changePct": 1.8,
      "change": 0.018,
      "turnover": 0.22
    },
    {
      "name": "创新药",
      "code": "159992",
      "price": 0.803,
      "changePct": 1.77,
      "change": 0.014,
      "turnover": 3.73
    },
    {
      "name": "人工智能",
      "code": "515980",
      "price": 0.784,
      "changePct": 1.69,
      "change": 0.013,
      "turnover": 1.71
    },
    {
      "name": "新能源",
      "code": "516160",
      "price": 1.831,
      "changePct": 1.44,
      "change": 0.026,
      "turnover": 0.91
    },
    {
      "name": "医疗",
      "code": "512170",
      "price": 0.337,
      "changePct": 1.2,
      "change": 0.004,
      "turnover": 2.98
    },
    {
      "name": "家电",
      "code": "159996",
      "price": 1.433,
      "changePct": 1.2,
      "change": 0.017,
      "turnover": 0.62
    },
    {
      "name": "基建",
      "code": "516950",
      "price": 0.94,
      "changePct": 1.18,
      "change": 0.011,
      "turnover": 0.03
    },
    {
      "name": "券商",
      "code": "512000",
      "price": 0.464,
      "changePct": 1.09,
      "change": 0.005,
      "turnover": 5.46
    },
    {
      "name": "新能源车",
      "code": "515030",
      "price": 1.205,
      "changePct": 1.09,
      "change": 0.013,
      "turnover": 0.86
    },
    {
      "name": "医药",
      "code": "512010",
      "price": 0.393,
      "changePct": 1.03,
      "change": 0.004,
      "turnover": 2.97
    },
    {
      "name": "食品",
      "code": "515710",
      "price": 0.55,
      "changePct": -0.18,
      "change": -0.001,
      "turnover": 0.54
    },
    {
      "name": "银行",
      "code": "512800",
      "price": 0.9,
      "changePct": -0.77,
      "change": -0.007,
      "turnover": 9.84
    },
    {
      "name": "白酒",
      "code": "512690",
      "price": 0.474,
      "changePct": -0.84,
      "change": -0.004,
      "turnover": 9.75
    }
  ],
  "etfFlow": [
    {
      "name": "科创50ETF",
      "code": "588000",
      "price": 1.448,
      "changePct": 3.35,
      "amount": 104.91,
      "netFlow": 26.23
    },
    {
      "name": "沪深300ETF",
      "code": "510300",
      "price": 4.088,
      "changePct": 0.62,
      "amount": 35.04,
      "netFlow": 8.76
    },
    {
      "name": "中证500ETF",
      "code": "510500",
      "price": 6.559,
      "changePct": 2.76,
      "amount": 32.52,
      "netFlow": 8.13
    },
    {
      "name": "上证50ETF",
      "code": "510050",
      "price": 2.887,
      "changePct": 0.1,
      "amount": 24.41,
      "netFlow": 6.1
    },
    {
      "name": "沪深300ETF",
      "code": "510310",
      "price": 3.975,
      "changePct": 0.66,
      "amount": 13.05,
      "netFlow": 3.26
    },
    {
      "name": "半导体ETF",
      "code": "512480",
      "price": 0.825,
      "changePct": 3.25,
      "amount": 12.78,
      "netFlow": 3.19
    },
    {
      "name": "沪深300ETF",
      "code": "159919",
      "price": 4.27,
      "changePct": 0.64,
      "amount": 6.09,
      "netFlow": 1.52
    },
    {
      "name": "券商ETF",
      "code": "512000",
      "price": 0.464,
      "changePct": 1.09,
      "amount": 5.46,
      "netFlow": 1.37
    },
    {
      "name": "医药ETF",
      "code": "512010",
      "price": 0.393,
      "changePct": 1.03,
      "amount": 2.97,
      "netFlow": 0.74
    },
    {
      "name": "新能源ETF",
      "code": "516160",
      "price": 1.831,
      "changePct": 1.44,
      "amount": 0.91,
      "netFlow": 0.23
    }
  ],
  "nationalTeamETF": [
    {
      "name": "华泰柏瑞沪深300ETF",
      "code": "510300",
      "price": 4.088,
      "changePct": 0.62,
      "amount": 35.04,
      "share": "--",
      "shareChange": "--",
      "status": "正常"
    },
    {
      "name": "华夏上证50ETF",
      "code": "510050",
      "price": 2.887,
      "changePct": 0.1,
      "amount": 24.41,
      "share": "--",
      "shareChange": "--",
      "status": "正常"
    },
    {
      "name": "南方中证500ETF",
      "code": "510500",
      "price": 6.559,
      "changePct": 2.76,
      "amount": 32.52,
      "share": "--",
      "shareChange": "--",
      "status": "正常"
    },
    {
      "name": "嘉实沪深300ETF",
      "code": "159919",
      "price": 4.27,
      "changePct": 0.64,
      "amount": 6.09,
      "share": "--",
      "shareChange": "--",
      "status": "正常"
    },
    {
      "name": "易方达沪深300ETF",
      "code": "510310",
      "price": 3.975,
      "changePct": 0.66,
      "amount": 13.05,
      "share": "--",
      "shareChange": "--",
      "status": "正常"
    }
  ],
  "sectorCrowding": [
    {
      "name": "军工",
      "turnover": 4.07,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "有色",
      "turnover": 5.59,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "半导体",
      "turnover": 12.78,
      "percentile": 55,
      "level": "中",
      "status": "适中"
    },
    {
      "name": "芯片",
      "turnover": 6.0,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "电子",
      "turnover": 0.48,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "地产",
      "turnover": 1.28,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "通信",
      "turnover": 24.68,
      "percentile": 55,
      "level": "中",
      "status": "适中"
    },
    {
      "name": "5G",
      "turnover": 5.61,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "传媒",
      "turnover": 1.62,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "游戏",
      "turnover": 0.51,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "云计算",
      "turnover": 1.26,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "煤炭",
      "turnover": 5.99,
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
      "name": "光伏",
      "turnover": 1.11,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "农业",
      "turnover": 0.42,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "计算机",
      "turnover": 0.22,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "创新药",
      "turnover": 3.73,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "人工智能",
      "turnover": 1.71,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "新能源",
      "turnover": 0.91,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "医疗",
      "turnover": 2.98,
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
      "nav": 3.9109,
      "ret1w": 4.79,
      "ret1m": -1.88,
      "ret3m": 0.02,
      "ret6m": -15.64,
      "ret1y": -19.75,
      "ret2y": -0.86,
      "ret3y": 63.86
    },
    {
      "code": "580008",
      "name": "东吴新产业精选股票A",
      "type": "股票型",
      "nav": 2.7131,
      "ret1w": 1.92,
      "ret1m": -6.05,
      "ret3m": 0.06,
      "ret6m": -35.26,
      "ret1y": -43.99,
      "ret2y": -31.05,
      "ret3y": -0.76
    },
    {
      "code": "540010",
      "name": "汇丰晋信科技先锋股票",
      "type": "股票型",
      "nav": 3.3675,
      "ret1w": 2.1,
      "ret1m": -8.02,
      "ret3m": 8.45,
      "ret6m": -42.8,
      "ret1y": -41.62,
      "ret2y": -6.28,
      "ret3y": 70.92
    },
    {
      "code": "540009",
      "name": "汇丰晋信消费红利股票",
      "type": "股票型",
      "nav": 0.8024,
      "ret1w": -0.11,
      "ret1m": 5.16,
      "ret3m": 3.51,
      "ret6m": 11.63,
      "ret1y": 20.53,
      "ret2y": 1.7,
      "ret3y": 7.97
    },
    {
      "code": "540008",
      "name": "汇丰晋信低碳先锋股票A",
      "type": "股票型",
      "nav": 1.7746,
      "ret1w": 1.55,
      "ret1m": -2.3,
      "ret3m": -15.87,
      "ret6m": -14.22,
      "ret1y": -22.98,
      "ret2y": -33.85,
      "ret3y": -29.68
    },
    {
      "code": "540007",
      "name": "汇丰晋信中小盘股票",
      "type": "股票型",
      "nav": 2.4552,
      "ret1w": 3.26,
      "ret1m": 0.86,
      "ret3m": -9.23,
      "ret6m": -9.88,
      "ret1y": -13.1,
      "ret2y": -29.91,
      "ret3y": -2.35
    },
    {
      "code": "540006",
      "name": "汇丰晋信大盘股票A",
      "type": "股票型",
      "nav": 5.2179,
      "ret1w": 0.68,
      "ret1m": -2.04,
      "ret3m": -4.56,
      "ret6m": -5.15,
      "ret1y": -2.15,
      "ret2y": -2.83,
      "ret3y": 25.69
    },
    {
      "code": "519975",
      "name": "长信量化中小盘股票A",
      "type": "股票型",
      "nav": 1.627,
      "ret1w": 3.04,
      "ret1m": -0.97,
      "ret3m": -2.63,
      "ret6m": -14.5,
      "ret1y": -16.22,
      "ret2y": -10.31,
      "ret3y": 21.06
    },
    {
      "code": "519965",
      "name": "长信量化多策略股票A",
      "type": "股票型",
      "nav": 1.1159,
      "ret1w": 2.02,
      "ret1m": -2.17,
      "ret3m": -1.08,
      "ret6m": -16.49,
      "ret1y": -17.06,
      "ret2y": -11.35,
      "ret3y": 6.08
    },
    {
      "code": "519935",
      "name": "长信创新驱动股票A",
      "type": "股票型",
      "nav": 2.492,
      "ret1w": 2.09,
      "ret1m": -2.66,
      "ret3m": -2.54,
      "ret6m": -25.79,
      "ret1y": -25.17,
      "ret2y": 7.32,
      "ret3y": 96.69
    },
    {
      "code": "519714",
      "name": "交银消费新驱动股票A",
      "type": "股票型",
      "nav": 1.222,
      "ret1w": 0.0,
      "ret1m": 5.44,
      "ret3m": 4.0,
      "ret6m": 7.67,
      "ret1y": 16.6,
      "ret2y": -0.65,
      "ret3y": -3.63
    },
    {
      "code": "519673",
      "name": "银河康乐股票A",
      "type": "股票型",
      "nav": 2.101,
      "ret1w": 2.89,
      "ret1m": 1.35,
      "ret3m": -8.01,
      "ret6m": -12.46,
      "ret1y": -6.12,
      "ret2y": -16.23,
      "ret3y": -4.46
    },
    {
      "code": "519606",
      "name": "国泰金鑫股票A",
      "type": "股票型",
      "nav": 1.3475,
      "ret1w": 2.34,
      "ret1m": -0.27,
      "ret3m": 11.28,
      "ret6m": -19.71,
      "ret1y": -47.29,
      "ret2y": -55.7,
      "ret3y": -30.19
    },
    {
      "code": "519193",
      "name": "万家消费成长A",
      "type": "股票型",
      "nav": 1.9331,
      "ret1w": -0.03,
      "ret1m": 2.89,
      "ret3m": -1.15,
      "ret6m": -0.95,
      "ret1y": 7.64,
      "ret2y": -1.3,
      "ret3y": -0.94
    },
    {
      "code": "501219",
      "name": "华夏智胜先锋股票(LOF)A",
      "type": "股票型",
      "nav": 1.4132,
      "ret1w": 2.52,
      "ret1m": -0.6,
      "ret3m": -0.09,
      "ret6m": -15.03,
      "ret1y": -16.25,
      "ret2y": -10.03,
      "ret3y": 16.5
    },
    {
      "code": "501201",
      "name": "红土创新科技创新股票(LOF)A",
      "type": "股票型",
      "nav": 1.4266,
      "ret1w": 2.41,
      "ret1m": -4.66,
      "ret3m": 1.62,
      "ret6m": -40.05,
      "ret1y": -49.31,
      "ret2y": -5.24,
      "ret3y": 38.99
    },
    {
      "code": "450009",
      "name": "国富中小盘股票A",
      "type": "股票型",
      "nav": 2.6232,
      "ret1w": 1.25,
      "ret1m": 1.25,
      "ret3m": 1.05,
      "ret6m": 1.0,
      "ret1y": 3.23,
      "ret2y": -1.69,
      "ret3y": 4.75
    },
    {
      "code": "399011",
      "name": "中海医疗保健主题股票A",
      "type": "股票型",
      "nav": 0.92,
      "ret1w": 2.11,
      "ret1m": 1.32,
      "ret3m": -2.85,
      "ret6m": -9.72,
      "ret1y": 9.79,
      "ret2y": -11.71,
      "ret3y": -17.04
    },
    {
      "code": "376510",
      "name": "摩根大盘蓝筹股票A",
      "type": "股票型",
      "nav": 2.4959,
      "ret1w": -0.15,
      "ret1m": 3.09,
      "ret3m": 3.02,
      "ret6m": 6.56,
      "ret1y": 9.31,
      "ret2y": 4.24,
      "ret3y": 14.25
    },
    {
      "code": "360001",
      "name": "光大量化股票A",
      "type": "股票型",
      "nav": 1.1872,
      "ret1w": 2.32,
      "ret1m": -0.24,
      "ret3m": -0.54,
      "ret6m": -10.54,
      "ret1y": -4.18,
      "ret2y": 0.28,
      "ret3y": 30.51
    },
    {
      "code": "970185",
      "name": "招商资管核心优势混合C",
      "type": "混合型",
      "nav": 0.9754,
      "ret1w": 2.02,
      "ret1m": -1.37,
      "ret3m": 1.08,
      "ret6m": -22.38,
      "ret1y": -26.72,
      "ret2y": -17.24,
      "ret3y": 4.28
    },
    {
      "code": "970184",
      "name": "招商资管核心优势混合A",
      "type": "混合型",
      "nav": 1.0387,
      "ret1w": 2.02,
      "ret1m": -1.35,
      "ret3m": 1.12,
      "ret6m": -22.3,
      "ret1y": -26.58,
      "ret2y": -16.92,
      "ret3y": 5.11
    },
    {
      "code": "970121",
      "name": "兴证资管金麒麟恒睿致远一年持有期混合C",
      "type": "混合型",
      "nav": 1.027,
      "ret1w": -0.02,
      "ret1m": -0.11,
      "ret3m": -2.19,
      "ret6m": -5.48,
      "ret1y": -6.97,
      "ret2y": -5.05,
      "ret3y": 0.17
    },
    {
      "code": "970119",
      "name": "兴证资管金麒麟恒睿致远一年持有期混合A",
      "type": "混合型",
      "nav": 1.0032,
      "ret1w": -0.02,
      "ret1m": -0.1,
      "ret3m": -2.15,
      "ret6m": -5.33,
      "ret1y": -6.69,
      "ret2y": -4.48,
      "ret3y": 1.38
    },
    {
      "code": "970069",
      "name": "兴证资管金麒麟消费升级混合C",
      "type": "混合型",
      "nav": 0.7106,
      "ret1w": -0.24,
      "ret1m": 2.99,
      "ret3m": -1.32,
      "ret6m": -1.44,
      "ret1y": -2.35,
      "ret2y": -11.9,
      "ret3y": 1.62
    },
    {
      "code": "970067",
      "name": "兴证资管金麒麟消费升级混合A",
      "type": "混合型",
      "nav": 0.7295,
      "ret1w": -0.25,
      "ret1m": 2.99,
      "ret3m": -1.29,
      "ret6m": -1.33,
      "ret1y": -2.11,
      "ret2y": -11.46,
      "ret3y": 2.63
    },
    {
      "code": "959991",
      "name": "兴证资管金麒麟领先优势一年持有期混合A",
      "type": "混合型",
      "nav": 1.9669,
      "ret1w": 1.5,
      "ret1m": -4.98,
      "ret3m": 1.71,
      "ret6m": -31.16,
      "ret1y": -35.51,
      "ret2y": -1.54,
      "ret3y": 71.24
    },
    {
      "code": "952099",
      "name": "国泰海通君得鑫两年持有混合C",
      "type": "混合型",
      "nav": 2.2644,
      "ret1w": 2.0,
      "ret1m": -0.13,
      "ret3m": -4.73,
      "ret6m": -9.17,
      "ret1y": -6.49,
      "ret2y": 4.92,
      "ret3y": 45.5
    },
    {
      "code": "952035",
      "name": "国泰海通君得诚混合",
      "type": "混合型",
      "nav": 0.6894,
      "ret1w": 2.5,
      "ret1m": -0.1,
      "ret3m": -4.98,
      "ret6m": -5.91,
      "ret1y": -13.96,
      "ret2y": -15.78,
      "ret3y": -3.57
    },
    {
      "code": "952004",
      "name": "国泰海通君得明混合A",
      "type": "混合型",
      "nav": 3.8343,
      "ret1w": 2.48,
      "ret1m": -0.87,
      "ret3m": -4.0,
      "ret6m": -6.41,
      "ret1y": -6.73,
      "ret2y": 23.38,
      "ret3y": 84.85
    },
    {
      "code": "881007",
      "name": "招商资管智远成长混合C",
      "type": "混合型",
      "nav": 0.451,
      "ret1w": 0.65,
      "ret1m": -0.92,
      "ret3m": -1.14,
      "ret6m": -11.08,
      "ret1y": -13.82,
      "ret2y": -2.95,
      "ret3y": 20.88
    },
    {
      "code": "880007",
      "name": "招商资管智远成长混合A",
      "type": "混合型",
      "nav": 0.4602,
      "ret1w": 0.68,
      "ret1m": -0.9,
      "ret3m": -1.1,
      "ret6m": -10.97,
      "ret1y": -13.64,
      "ret2y": -2.54,
      "ret3y": 21.88
    },
    {
      "code": "770001",
      "name": "德邦优化A",
      "type": "混合型",
      "nav": 1.2603,
      "ret1w": 0.33,
      "ret1m": -0.29,
      "ret3m": 0.29,
      "ret6m": -1.72,
      "ret1y": -1.12,
      "ret2y": -2.18,
      "ret3y": -0.11
    },
    {
      "code": "762001",
      "name": "国金国鑫发起A",
      "type": "混合型",
      "nav": 1.0704,
      "ret1w": 0.58,
      "ret1m": 2.23,
      "ret3m": -0.63,
      "ret6m": -4.64,
      "ret1y": 0.71,
      "ret2y": -9.27,
      "ret3y": 1.71
    },
    {
      "code": "750005",
      "name": "安信平稳增长混合发起A",
      "type": "混合型",
      "nav": 1.1669,
      "ret1w": 0.66,
      "ret1m": -0.46,
      "ret3m": 0.27,
      "ret6m": -15.25,
      "ret1y": -24.7,
      "ret2y": -22.85,
      "ret3y": -18.35
    },
    {
      "code": "750001",
      "name": "安信灵活配置混合A",
      "type": "混合型",
      "nav": 2.7015,
      "ret1w": 0.7,
      "ret1m": -3.46,
      "ret3m": 0.33,
      "ret6m": -11.02,
      "ret1y": -12.09,
      "ret2y": -4.5,
      "ret3y": 23.6
    },
    {
      "code": "740001",
      "name": "长安宏观策略混合A",
      "type": "混合型",
      "nav": 2.192,
      "ret1w": 1.58,
      "ret1m": -4.57,
      "ret3m": 5.18,
      "ret6m": -34.39,
      "ret1y": -45.43,
      "ret2y": -6.92,
      "ret3y": 75.08
    },
    {
      "code": "730002",
      "name": "方正富邦红利精选混合A",
      "type": "混合型",
      "nav": 1.5915,
      "ret1w": -0.17,
      "ret1m": 0.3,
      "ret3m": 1.76,
      "ret6m": 5.24,
      "ret1y": 9.49,
      "ret2y": 6.94,
      "ret3y": 5.9
    },
    {
      "code": "730001",
      "name": "方正富邦创新动力混合A",
      "type": "混合型",
      "nav": 0.5038,
      "ret1w": 5.38,
      "ret1m": -1.72,
      "ret3m": -9.13,
      "ret6m": -20.39,
      "ret1y": -34.38,
      "ret2y": -10.85,
      "ret3y": -17.17
    },
    {
      "code": "720001",
      "name": "财通价值动量混合A",
      "type": "混合型",
      "nav": 8.728,
      "ret1w": 1.26,
      "ret1m": -7.35,
      "ret3m": 2.08,
      "ret6m": -39.84,
      "ret1y": -41.44,
      "ret2y": 11.31,
      "ret3y": 101.9
    },
    {
      "code": "970205",
      "name": "兴证资管金麒麟兴享增利六个月持有期债券C",
      "type": "债券型",
      "nav": 1.0437,
      "ret1w": 0.1,
      "ret1m": -0.23,
      "ret3m": -0.67,
      "ret6m": -2.18,
      "ret1y": -3.03,
      "ret2y": -1.3,
      "ret3y": 1.23
    },
    {
      "code": "970204",
      "name": "兴证资管金麒麟兴享增利六个月持有期债券A",
      "type": "债券型",
      "nav": 1.0915,
      "ret1w": 0.09,
      "ret1m": -0.23,
      "ret3m": -0.66,
      "ret6m": -2.16,
      "ret1y": -2.94,
      "ret2y": -1.11,
      "ret3y": 1.84
    },
    {
      "code": "970182",
      "name": "招商资管招朝鑫中短债债券C",
      "type": "债券型",
      "nav": 1.0681,
      "ret1w": 0.02,
      "ret1m": 0.09,
      "ret3m": 0.01,
      "ret6m": 0.31,
      "ret1y": 0.58,
      "ret2y": 1.55,
      "ret3y": 2.54
    },
    {
      "code": "970170",
      "name": "兴证资管金麒麟悦享添利30天滚动持有债券C",
      "type": "债券型",
      "nav": 1.1026,
      "ret1w": 0.01,
      "ret1m": 0.07,
      "ret3m": -0.01,
      "ret6m": 0.32,
      "ret1y": 0.59,
      "ret2y": 1.53,
      "ret3y": 3.64
    },
    {
      "code": "970168",
      "name": "兴证资管金麒麟悦享添利30天滚动持有债券A",
      "type": "债券型",
      "nav": 1.1126,
      "ret1w": 0.01,
      "ret1m": 0.07,
      "ret3m": 0.01,
      "ret6m": 0.37,
      "ret1y": 0.69,
      "ret2y": 1.73,
      "ret3y": 4.07
    },
    {
      "code": "970166",
      "name": "招商资管增益添彩一个月持有期中短债债券C",
      "type": "债券型",
      "nav": 1.0795,
      "ret1w": 0.01,
      "ret1m": 0.08,
      "ret3m": 0.07,
      "ret6m": 0.31,
      "ret1y": 0.61,
      "ret2y": 1.52,
      "ret3y": 2.46
    },
    {
      "code": "970165",
      "name": "招商资管增益添彩一个月持有期中短债债券A",
      "type": "债券型",
      "nav": 1.0948,
      "ret1w": 0.01,
      "ret1m": 0.09,
      "ret3m": 0.1,
      "ret6m": 0.38,
      "ret1y": 0.75,
      "ret2y": 1.83,
      "ret3y": 3.1
    },
    {
      "code": "952320",
      "name": "国泰海通君得盈债券C",
      "type": "债券型",
      "nav": 1.0019,
      "ret1w": 0.53,
      "ret1m": -0.34,
      "ret3m": -0.7,
      "ret6m": -6.05,
      "ret1y": -6.7,
      "ret2y": -1.27,
      "ret3y": 3.65
    },
    {
      "code": "952024",
      "name": "国泰海通君得盛债券A",
      "type": "债券型",
      "nav": 1.1504,
      "ret1w": 0.88,
      "ret1m": -0.36,
      "ret3m": -0.83,
      "ret6m": -5.94,
      "ret1y": -6.93,
      "ret2y": -4.09,
      "ret3y": -1.62
    },
    {
      "code": "952020",
      "name": "国泰海通君得盈债券A",
      "type": "债券型",
      "nav": 1.0093,
      "ret1w": 0.54,
      "ret1m": -0.33,
      "ret3m": -0.67,
      "ret6m": -5.95,
      "ret1y": -6.51,
      "ret2y": -0.88,
      "ret3y": 4.49
    },
    {
      "code": "952001",
      "name": "国泰海通君得利短债A",
      "type": "债券型",
      "nav": 1.0444,
      "ret1w": 0.02,
      "ret1m": 0.07,
      "ret3m": -0.12,
      "ret6m": 0.19,
      "ret1y": 0.53,
      "ret2y": 1.57,
      "ret3y": 3.25
    },
    {
      "code": "890011",
      "name": "长江聚利债券型A",
      "type": "债券型",
      "nav": 1.0944,
      "ret1w": 0.27,
      "ret1m": -0.63,
      "ret3m": -0.42,
      "ret6m": -6.51,
      "ret1y": -9.16,
      "ret2y": -7.39,
      "ret3y": -1.12
    },
    {
      "code": "890005",
      "name": "长江尊利债券A",
      "type": "债券型",
      "nav": 1.2005,
      "ret1w": 0.07,
      "ret1m": 0.07,
      "ret3m": -0.59,
      "ret6m": -1.18,
      "ret1y": -1.6,
      "ret2y": 0.66,
      "ret3y": 9.02
    },
    {
      "code": "881013",
      "name": "招商资管智远增利债券C",
      "type": "债券型",
      "nav": 1.1185,
      "ret1w": 0.2,
      "ret1m": -0.1,
      "ret3m": -0.16,
      "ret6m": -1.62,
      "ret1y": -2.1,
      "ret2y": 0.58,
      "ret3y": 6.5
    },
    {
      "code": "881012",
      "name": "招商资管智远增利债券A",
      "type": "债券型",
      "nav": 1.1899,
      "ret1w": 0.2,
      "ret1m": -0.09,
      "ret3m": -0.13,
      "ret6m": -1.52,
      "ret1y": -1.9,
      "ret2y": 0.98,
      "ret3y": 7.39
    },
    {
      "code": "539002",
      "name": "建信新兴市场混合(QDII)A",
      "type": "QDII",
      "nav": 1.706,
      "ret1w": -4.26,
      "ret1m": -2.79,
      "ret3m": -2.29,
      "ret6m": -29.45,
      "ret1y": -30.68,
      "ret2y": 18.55,
      "ret3y": 67.09
    },
    {
      "code": "519696",
      "name": "交银环球精选混合(QDII)A",
      "type": "QDII",
      "nav": 2.7965,
      "ret1w": -0.8,
      "ret1m": -1.29,
      "ret3m": -1.8,
      "ret6m": -6.65,
      "ret1y": -3.14,
      "ret2y": -1.31,
      "ret3y": 18.91
    },
    {
      "code": "519601",
      "name": "海富通中国海外混合",
      "type": "QDII",
      "nav": 1.586,
      "ret1w": 0.7,
      "ret1m": -0.89,
      "ret3m": -4.28,
      "ret6m": -15.52,
      "ret1y": -22.98,
      "ret2y": -12.7,
      "ret3y": 14.55
    },
    {
      "code": "501312",
      "name": "华宝海外科技股票(QDII-LOF)A",
      "type": "QDII",
      "nav": 2.0333,
      "ret1w": -2.35,
      "ret1m": -1.9,
      "ret3m": -4.4,
      "ret6m": -15.54,
      "ret1y": -10.98,
      "ret2y": -1.68,
      "ret3y": 17.0
    },
    {
      "code": "501300",
      "name": "海富通全球收益债券人民币",
      "type": "QDII",
      "nav": 0.9233,
      "ret1w": 0.13,
      "ret1m": -0.12,
      "ret3m": -0.43,
      "ret6m": -1.28,
      "ret1y": -1.87,
      "ret2y": -5.36,
      "ret3y": -3.64
    },
    {
      "code": "501226",
      "name": "长城全球新能源车股票发起式(QDII)A",
      "type": "QDII",
      "nav": 2.0842,
      "ret1w": -1.45,
      "ret1m": -3.0,
      "ret3m": -5.94,
      "ret6m": -22.27,
      "ret1y": -23.72,
      "ret2y": 6.2,
      "ret3y": 38.47
    },
    {
      "code": "486002",
      "name": "工银全球精选股票(QDII)",
      "type": "QDII",
      "nav": 4.213,
      "ret1w": -0.68,
      "ret1m": -1.06,
      "ret3m": -2.25,
      "ret6m": -9.1,
      "ret1y": -7.95,
      "ret2y": -5.43,
      "ret3y": 3.62
    },
    {
      "code": "460010",
      "name": "华泰柏瑞亚洲领导企业混合",
      "type": "QDII",
      "nav": 0.75,
      "ret1w": -0.13,
      "ret1m": -1.19,
      "ret3m": -0.92,
      "ret6m": -22.12,
      "ret1y": -16.01,
      "ret2y": -34.55,
      "ret3y": -19.79
    },
    {
      "code": "457001",
      "name": "国富亚洲机会股票(QDII)A",
      "type": "QDII",
      "nav": 2.1186,
      "ret1w": -2.36,
      "ret1m": -2.06,
      "ret3m": -2.44,
      "ret6m": -27.54,
      "ret1y": -30.56,
      "ret2y": 21.03,
      "ret3y": 78.54
    },
    {
      "code": "378546",
      "name": "摩根全球天然资源混合(QDII)A",
      "type": "QDII",
      "nav": 1.4385,
      "ret1w": -0.41,
      "ret1m": 2.25,
      "ret3m": -2.47,
      "ret6m": -11.71,
      "ret1y": -2.7,
      "ret2y": 10.2,
      "ret3y": 41.46
    },
    {
      "code": "378006",
      "name": "摩根全球新兴市场混合(QDII)A",
      "type": "QDII",
      "nav": 1.4883,
      "ret1w": -0.6,
      "ret1m": -2.16,
      "ret3m": -2.46,
      "ret6m": -16.25,
      "ret1y": -11.81,
      "ret2y": 3.84,
      "ret3y": 32.35
    },
    {
      "code": "377016",
      "name": "摩根亚太优势混合(QDII)A",
      "type": "QDII",
      "nav": 1.1346,
      "ret1w": -0.6,
      "ret1m": -1.3,
      "ret3m": -1.14,
      "ret6m": -15.98,
      "ret1y": -15.96,
      "ret2y": -3.52,
      "ret3y": 15.6
    },
    {
      "code": "320017",
      "name": "诺安全球收益不动产(QDII)A",
      "type": "QDII",
      "nav": 1.29,
      "ret1w": -0.46,
      "ret1m": 1.02,
      "ret3m": 0.08,
      "ret6m": -0.08,
      "ret1y": -2.49,
      "ret2y": 5.65,
      "ret3y": -7.92
    },
    {
      "code": "320013",
      "name": "诺安全球黄金(QDII-FOF)A",
      "type": "QDII",
      "nav": 1.796,
      "ret1w": 0.0,
      "ret1m": 3.52,
      "ret3m": -6.94,
      "ret6m": -15.08,
      "ret1y": -14.15,
      "ret2y": -15.16,
      "ret3y": 26.59
    },
    {
      "code": "270023",
      "name": "广发全球精选股票(QDII)人民币A",
      "type": "QDII",
      "nav": 4.9918,
      "ret1w": -1.22,
      "ret1m": -2.36,
      "ret3m": -3.45,
      "ret6m": -21.48,
      "ret1y": -23.26,
      "ret2y": 5.49,
      "ret3y": 24.44
    },
    {
      "code": "952303",
      "name": "国泰海通中债1-3年政金债C",
      "type": "指数型",
      "nav": 1.0141,
      "ret1w": 0.0,
      "ret1m": 0.07,
      "ret3m": -0.09,
      "ret6m": 0.59,
      "ret1y": 1.03,
      "ret2y": 2.66,
      "ret3y": 3.52
    },
    {
      "code": "952003",
      "name": "国泰海通中债1-3年政金债A",
      "type": "指数型",
      "nav": 1.0018,
      "ret1w": 0.01,
      "ret1m": 0.07,
      "ret3m": -0.09,
      "ret6m": 0.61,
      "ret1y": 1.04,
      "ret2y": 2.73,
      "ret3y": 3.68
    },
    {
      "code": "740101",
      "name": "长安沪深300非周期A",
      "type": "指数型",
      "nav": 1.201,
      "ret1w": 0.67,
      "ret1m": -2.04,
      "ret3m": -1.4,
      "ret6m": -14.64,
      "ret1y": -20.36,
      "ret2y": -15.66,
      "ret3y": -2.04
    },
    {
      "code": "700002",
      "name": "平安深证300指数增强",
      "type": "指数型",
      "nav": 2.21,
      "ret1w": 1.28,
      "ret1m": -2.51,
      "ret3m": -2.86,
      "ret6m": -21.38,
      "ret1y": -24.55,
      "ret2y": -17.75,
      "ret3y": 3.32
    },
    {
      "code": "690008",
      "name": "民生中证内地资源主题指数A",
      "type": "指数型",
      "nav": 1.3912,
      "ret1w": 2.31,
      "ret1m": -0.2,
      "ret3m": -4.38,
      "ret6m": -17.86,
      "ret1y": -14.61,
      "ret2y": -10.41,
      "ret3y": 30.02
    },
    {
      "code": "673101",
      "name": "西部利得沪深300指数增强C",
      "type": "指数型",
      "nav": 1.8305,
      "ret1w": 0.62,
      "ret1m": -1.38,
      "ret3m": -0.73,
      "ret6m": -14.01,
      "ret1y": -14.04,
      "ret2y": -7.36,
      "ret3y": 6.59
    },
    {
      "code": "673100",
      "name": "西部利得沪深300指数增强A",
      "type": "指数型",
      "nav": 1.885,
      "ret1w": 0.62,
      "ret1m": -1.37,
      "ret3m": -0.69,
      "ret6m": -13.92,
      "ret1y": -13.86,
      "ret2y": -6.98,
      "ret3y": 7.45
    },
    {
      "code": "660011",
      "name": "农银中证500指数A",
      "type": "指数型",
      "nav": 1.698,
      "ret1w": 2.49,
      "ret1m": 0.35,
      "ret3m": -1.04,
      "ret6m": -15.32,
      "ret1y": -17.09,
      "ret2y": -7.98,
      "ret3y": 10.18
    },
    {
      "code": "660008",
      "name": "农银沪深300指数A",
      "type": "指数型",
      "nav": 1.5826,
      "ret1w": 0.47,
      "ret1m": -1.59,
      "ret3m": -0.96,
      "ret6m": -11.1,
      "ret1y": -13.38,
      "ret2y": -11.22,
      "ret3y": 3.83
    },
    {
      "code": "590007",
      "name": "中邮中证500指数增强A",
      "type": "指数型",
      "nav": 1.4459,
      "ret1w": 2.21,
      "ret1m": 0.74,
      "ret3m": -1.81,
      "ret6m": -9.03,
      "ret1y": -8.3,
      "ret2y": -2.41,
      "ret3y": 20.24
    },
    {
      "code": "585001",
      "name": "东吴中证新兴指数",
      "type": "指数型",
      "nav": 1.4775,
      "ret1w": 1.12,
      "ret1m": -4.11,
      "ret3m": -1.85,
      "ret6m": -23.94,
      "ret1y": -30.05,
      "ret2y": -18.38,
      "ret3y": 6.51
    },
    {
      "code": "540012",
      "name": "汇丰晋信恒生龙头指数A",
      "type": "指数型",
      "nav": 1.9938,
      "ret1w": -0.37,
      "ret1m": -1.41,
      "ret3m": -1.4,
      "ret6m": -7.28,
      "ret1y": -4.23,
      "ret2y": -9.88,
      "ret3y": 5.39
    },
    {
      "code": "539003",
      "name": "建信富时100指数(QDII)A人民币",
      "type": "指数型",
      "nav": 1.4831,
      "ret1w": 0.16,
      "ret1m": 1.72,
      "ret3m": -0.5,
      "ret6m": -2.75,
      "ret1y": 1.45,
      "ret2y": 6.28,
      "ret3y": 27.23
    },
    {
      "code": "539001",
      "name": "建信纳斯达克100指数(QDII)A人民币",
      "type": "指数型",
      "nav": 3.0942,
      "ret1w": -1.49,
      "ret1m": -2.02,
      "ret3m": -1.76,
      "ret6m": -10.35,
      "ret1y": -8.98,
      "ret2y": -2.31,
      "ret3y": 11.92
    },
    {
      "code": "530018",
      "name": "建信深证100指数增强",
      "type": "指数型",
      "nav": 2.158,
      "ret1w": 0.84,
      "ret1m": -3.09,
      "ret3m": -3.21,
      "ret6m": -21.24,
      "ret1y": -27.06,
      "ret2y": -19.16,
      "ret3y": 1.55
    },
    {
      "code": "970195",
      "name": "兴证资管金麒麟3个月(FOF)C",
      "type": "XZZGJQL3GYFOFC",
      "nav": 0.9402,
      "ret1w": -2.03,
      "ret1m": -0.16,
      "ret3m": -3.69,
      "ret6m": -18.89,
      "ret1y": -27.9,
      "ret2y": -13.88,
      "ret3y": 7.16
    },
    {
      "code": "970194",
      "name": "兴证资管金麒麟3个月(FOF)A",
      "type": "XZZGJQL3GYFOFA",
      "nav": 0.9437,
      "ret1w": -2.03,
      "ret1m": -0.16,
      "ret3m": -3.67,
      "ret6m": -18.73,
      "ret1y": -27.7,
      "ret2y": -13.78,
      "ret3y": 6.85
    },
    {
      "code": "952313",
      "name": "国泰海通君得益三个月持有混合(FOF)C",
      "type": "GTHTJDYSGYCYHHFOFC",
      "nav": 1.1969,
      "ret1w": -0.03,
      "ret1m": -2.29,
      "ret3m": -2.46,
      "ret6m": -14.36,
      "ret1y": -21.9,
      "ret2y": -12.95,
      "ret3y": 4.41
    },
    {
      "code": "952013",
      "name": "国泰海通君得益三个月持有混合(FOF)A",
      "type": "GTHTJDYSGYCYHHFOFA",
      "nav": 1.2255,
      "ret1w": -0.03,
      "ret1m": -2.3,
      "ret3m": -2.44,
      "ret6m": -14.28,
      "ret1y": -21.75,
      "ret2y": -12.6,
      "ret3y": 5.26
    },
    {
      "code": "890008",
      "name": "长江智选3个月持有混合(FOF)A",
      "type": "CJZX3GYCYHHFOFA",
      "nav": 1.682,
      "ret1w": -1.68,
      "ret1m": -4.85,
      "ret3m": 0.27,
      "ret6m": -16.39,
      "ret1y": -26.95,
      "ret2y": -10.54,
      "ret3y": 15.75
    },
    {
      "code": "881011",
      "name": "招商资管睿丰三个月持有期债券C",
      "type": "ZSZGRFSGYCYQZQC",
      "nav": 1.1543,
      "ret1w": 0.17,
      "ret1m": 0.22,
      "ret3m": -0.56,
      "ret6m": -0.86,
      "ret1y": -1.05,
      "ret2y": 0.72,
      "ret3y": 4.21
    },
    {
      "code": "881010",
      "name": "招商资管睿丰三个月持有期债券A",
      "type": "ZSZGRFSGYCYQZQA",
      "nav": 1.175,
      "ret1w": 0.18,
      "ret1m": 0.22,
      "ret3m": -0.52,
      "ret6m": -0.78,
      "ret1y": -0.89,
      "ret2y": 1.04,
      "ret3y": 4.85
    },
    {
      "code": "880002",
      "name": "招商资管招朝鑫中短债债券A",
      "type": "ZSZGZCXZDZZQA",
      "nav": 1.0891,
      "ret1w": 0.02,
      "ret1m": 0.1,
      "ret3m": 0.05,
      "ret6m": 0.4,
      "ret1y": 0.74,
      "ret2y": 1.86,
      "ret3y": 3.14
    },
    {
      "code": "750003",
      "name": "安信目标收益债券C",
      "type": "AXMBSYZQC",
      "nav": 1.4111,
      "ret1w": 0.02,
      "ret1m": 0.15,
      "ret3m": -0.13,
      "ret6m": 0.09,
      "ret1y": 0.08,
      "ret2y": 0.56,
      "ret3y": 3.55
    },
    {
      "code": "750002",
      "name": "安信目标收益债券A",
      "type": "AXMBSYZQA",
      "nav": 1.465,
      "ret1w": 0.03,
      "ret1m": 0.16,
      "ret3m": -0.09,
      "ret6m": 0.2,
      "ret1y": 0.28,
      "ret2y": 0.97,
      "ret3y": 4.39
    },
    {
      "code": "720003",
      "name": "财通收益增强债券A",
      "type": "CTSYZQZQA",
      "nav": 1.8379,
      "ret1w": 1.39,
      "ret1m": -1.41,
      "ret3m": -1.59,
      "ret6m": -12.84,
      "ret1y": -10.7,
      "ret2y": 5.72,
      "ret3y": 27.48
    },
    {
      "code": "720002",
      "name": "财通可转债债券A",
      "type": "CTKZZZQA",
      "nav": 0.9808,
      "ret1w": 2.13,
      "ret1m": -0.49,
      "ret3m": -3.64,
      "ret6m": -20.88,
      "ret1y": -20.34,
      "ret2y": -13.98,
      "ret3y": 3.58
    }
  ],
  "fundHistories": {
    "671030": [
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
      },
      {
        "date": "2026-12-07",
        "nav": 3.7323
      },
      {
        "date": "2026-12-08",
        "nav": 3.9109
      }
    ],
    "580008": [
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
      },
      {
        "date": "2026-12-07",
        "nav": 2.6621
      },
      {
        "date": "2026-12-08",
        "nav": 2.7131
      }
    ],
    "540010": [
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
      },
      {
        "date": "2026-12-07",
        "nav": 3.2982
      },
      {
        "date": "2026-12-08",
        "nav": 3.3675
      }
    ],
    "540009": [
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
      },
      {
        "date": "2026-12-07",
        "nav": 0.8033
      },
      {
        "date": "2026-12-08",
        "nav": 0.8024
      }
    ],
    "540008": [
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
      },
      {
        "date": "2026-12-07",
        "nav": 1.7475
      },
      {
        "date": "2026-12-08",
        "nav": 1.7746
      }
    ],
    "540007": [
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
      },
      {
        "date": "2026-12-07",
        "nav": 2.3776
      },
      {
        "date": "2026-12-08",
        "nav": 2.4552
      }
    ],
    "540006": [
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
      },
      {
        "date": "2026-12-07",
        "nav": 5.1825
      },
      {
        "date": "2026-12-08",
        "nav": 5.2179
      }
    ],
    "519975": [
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
      },
      {
        "date": "2026-12-07",
        "nav": 1.579
      },
      {
        "date": "2026-12-08",
        "nav": 1.627
      }
    ],
    "519965": [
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
      },
      {
        "date": "2026-12-07",
        "nav": 1.0938
      },
      {
        "date": "2026-12-08",
        "nav": 1.1159
      }
    ],
    "519935": [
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
      },
      {
        "date": "2026-12-07",
        "nav": 2.441
      },
      {
        "date": "2026-12-08",
        "nav": 2.492
      }
    ],
    "519714": [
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
      },
      {
        "date": "2026-12-07",
        "nav": 1.222
      },
      {
        "date": "2026-12-08",
        "nav": 1.222
      }
    ],
    "519673": [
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
      },
      {
        "date": "2026-12-07",
        "nav": 2.042
      },
      {
        "date": "2026-12-08",
        "nav": 2.101
      }
    ],
    "519606": [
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
      },
      {
        "date": "2026-12-07",
        "nav": 1.3167
      },
      {
        "date": "2026-12-08",
        "nav": 1.3475
      }
    ],
    "519193": [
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
      },
      {
        "date": "2026-12-07",
        "nav": 1.9337
      },
      {
        "date": "2026-12-08",
        "nav": 1.9331
      }
    ],
    "501219": [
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
      },
      {
        "date": "2026-12-07",
        "nav": 1.3785
      },
      {
        "date": "2026-12-08",
        "nav": 1.4132
      }
    ],
    "501201": [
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
      },
      {
        "date": "2026-12-07",
        "nav": 1.393
      },
      {
        "date": "2026-12-08",
        "nav": 1.4266
      }
    ],
    "450009": [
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
      },
      {
        "date": "2026-12-07",
        "nav": 2.5907
      },
      {
        "date": "2026-12-08",
        "nav": 2.6232
      }
    ],
    "399011": [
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
      },
      {
        "date": "2026-12-07",
        "nav": 0.901
      },
      {
        "date": "2026-12-08",
        "nav": 0.92
      }
    ],
    "376510": [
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
      },
      {
        "date": "2026-12-07",
        "nav": 2.4996
      },
      {
        "date": "2026-12-08",
        "nav": 2.4959
      }
    ],
    "360001": [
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
      },
      {
        "date": "2026-12-07",
        "nav": 1.1603
      },
      {
        "date": "2026-12-08",
        "nav": 1.1872
      }
    ],
    "970185": [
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
      },
      {
        "date": "2026-12-07",
        "nav": 0.9561
      },
      {
        "date": "2026-12-08",
        "nav": 0.9754
      }
    ],
    "970184": [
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
      },
      {
        "date": "2026-12-07",
        "nav": 1.0181
      },
      {
        "date": "2026-12-08",
        "nav": 1.0387
      }
    ],
    "970121": [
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
      },
      {
        "date": "2026-12-07",
        "nav": 1.0272
      },
      {
        "date": "2026-12-08",
        "nav": 1.027
      }
    ],
    "970119": [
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
      },
      {
        "date": "2026-12-07",
        "nav": 1.0034
      },
      {
        "date": "2026-12-08",
        "nav": 1.0032
      }
    ],
    "970069": [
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
      },
      {
        "date": "2026-12-07",
        "nav": 0.7123
      },
      {
        "date": "2026-12-08",
        "nav": 0.7106
      }
    ],
    "970067": [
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
      },
      {
        "date": "2026-12-07",
        "nav": 0.7313
      },
      {
        "date": "2026-12-08",
        "nav": 0.7295
      }
    ],
    "959991": [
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
      },
      {
        "date": "2026-12-07",
        "nav": 1.9378
      },
      {
        "date": "2026-12-08",
        "nav": 1.9669
      }
    ],
    "952099": [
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
      },
      {
        "date": "2026-12-07",
        "nav": 2.2201
      },
      {
        "date": "2026-12-08",
        "nav": 2.2644
      }
    ],
    "952035": [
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
      },
      {
        "date": "2026-12-07",
        "nav": 0.6726
      },
      {
        "date": "2026-12-08",
        "nav": 0.6894
      }
    ],
    "952004": [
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
      },
      {
        "date": "2026-12-07",
        "nav": 3.7414
      },
      {
        "date": "2026-12-08",
        "nav": 3.8343
      }
    ],
    "881007": [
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
      },
      {
        "date": "2026-12-07",
        "nav": 0.4481
      },
      {
        "date": "2026-12-08",
        "nav": 0.451
      }
    ],
    "880007": [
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
      },
      {
        "date": "2026-12-07",
        "nav": 0.4571
      },
      {
        "date": "2026-12-08",
        "nav": 0.4602
      }
    ],
    "770001": [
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
      },
      {
        "date": "2026-12-07",
        "nav": 1.2562
      },
      {
        "date": "2026-12-08",
        "nav": 1.2603
      }
    ],
    "762001": [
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
      },
      {
        "date": "2026-12-07",
        "nav": 1.0642
      },
      {
        "date": "2026-12-08",
        "nav": 1.0704
      }
    ],
    "750005": [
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
      },
      {
        "date": "2026-12-07",
        "nav": 1.1593
      },
      {
        "date": "2026-12-08",
        "nav": 1.1669
      }
    ],
    "750001": [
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
      },
      {
        "date": "2026-12-07",
        "nav": 2.6828
      },
      {
        "date": "2026-12-08",
        "nav": 2.7015
      }
    ],
    "740001": [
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
      },
      {
        "date": "2026-12-07",
        "nav": 2.158
      },
      {
        "date": "2026-12-08",
        "nav": 2.192
      }
    ],
    "730002": [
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
      },
      {
        "date": "2026-12-07",
        "nav": 1.5942
      },
      {
        "date": "2026-12-08",
        "nav": 1.5915
      }
    ],
    "730001": [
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
      },
      {
        "date": "2026-12-07",
        "nav": 0.4781
      },
      {
        "date": "2026-12-08",
        "nav": 0.5038
      }
    ],
    "720001": [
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
      },
      {
        "date": "2026-12-07",
        "nav": 8.619
      },
      {
        "date": "2026-12-08",
        "nav": 8.728
      }
    ]
  },
  "fundPremium": [
    {
      "code": "671030",
      "name": "西部利得事件驱动股票A",
      "type": "股票型",
      "discount": 0.09,
      "nav": 3.9109,
      "price": 3.9109,
      "signal": "正常"
    },
    {
      "code": "580008",
      "name": "东吴新产业精选股票A",
      "type": "股票型",
      "discount": 0.3,
      "nav": 2.7131,
      "price": 2.7131,
      "signal": "正常"
    },
    {
      "code": "540010",
      "name": "汇丰晋信科技先锋股票",
      "type": "股票型",
      "discount": 0.4,
      "nav": 3.3675,
      "price": 3.3675,
      "signal": "正常"
    },
    {
      "code": "540009",
      "name": "汇丰晋信消费红利股票",
      "type": "股票型",
      "discount": -0.26,
      "nav": 0.8024,
      "price": 0.8024,
      "signal": "正常"
    },
    {
      "code": "540008",
      "name": "汇丰晋信低碳先锋股票A",
      "type": "股票型",
      "discount": 0.11,
      "nav": 1.7746,
      "price": 1.7746,
      "signal": "正常"
    },
    {
      "code": "540007",
      "name": "汇丰晋信中小盘股票",
      "type": "股票型",
      "discount": -0.04,
      "nav": 2.4552,
      "price": 2.4552,
      "signal": "正常"
    },
    {
      "code": "540006",
      "name": "汇丰晋信大盘股票A",
      "type": "股票型",
      "discount": 0.1,
      "nav": 5.2179,
      "price": 5.2179,
      "signal": "正常"
    },
    {
      "code": "519975",
      "name": "长信量化中小盘股票A",
      "type": "股票型",
      "discount": 0.05,
      "nav": 1.627,
      "price": 1.627,
      "signal": "正常"
    },
    {
      "code": "519965",
      "name": "长信量化多策略股票A",
      "type": "股票型",
      "discount": 0.11,
      "nav": 1.1159,
      "price": 1.1159,
      "signal": "正常"
    },
    {
      "code": "519935",
      "name": "长信创新驱动股票A",
      "type": "股票型",
      "discount": 0.13,
      "nav": 2.492,
      "price": 2.492,
      "signal": "正常"
    },
    {
      "code": "519714",
      "name": "交银消费新驱动股票A",
      "type": "股票型",
      "discount": -0.27,
      "nav": 1.222,
      "price": 1.222,
      "signal": "正常"
    },
    {
      "code": "519673",
      "name": "银河康乐股票A",
      "type": "股票型",
      "discount": -0.07,
      "nav": 2.101,
      "price": 2.101,
      "signal": "正常"
    },
    {
      "code": "519606",
      "name": "国泰金鑫股票A",
      "type": "股票型",
      "discount": 0.01,
      "nav": 1.3475,
      "price": 1.3475,
      "signal": "正常"
    },
    {
      "code": "519193",
      "name": "万家消费成长A",
      "type": "股票型",
      "discount": -0.14,
      "nav": 1.9331,
      "price": 1.9331,
      "signal": "正常"
    },
    {
      "code": "501219",
      "name": "华夏智胜先锋股票(LOF)A",
      "type": "股票型",
      "discount": 0.03,
      "nav": 1.4132,
      "price": 1.4132,
      "signal": "正常"
    },
    {
      "code": "501201",
      "name": "红土创新科技创新股票(LOF)A",
      "type": "股票型",
      "discount": 0.23,
      "nav": 1.4266,
      "price": 1.4266,
      "signal": "正常"
    },
    {
      "code": "450009",
      "name": "国富中小盘股票A",
      "type": "股票型",
      "discount": -0.06,
      "nav": 2.6232,
      "price": 2.6232,
      "signal": "正常"
    },
    {
      "code": "399011",
      "name": "中海医疗保健主题股票A",
      "type": "股票型",
      "discount": -0.07,
      "nav": 0.92,
      "price": 0.92,
      "signal": "正常"
    },
    {
      "code": "376510",
      "name": "摩根大盘蓝筹股票A",
      "type": "股票型",
      "discount": -0.15,
      "nav": 2.4959,
      "price": 2.4959,
      "signal": "正常"
    },
    {
      "code": "360001",
      "name": "光大量化股票A",
      "type": "股票型",
      "discount": 0.01,
      "nav": 1.1872,
      "price": 1.1872,
      "signal": "正常"
    }
  ],
  "fundRiskMetrics": [
    {
      "code": "671030",
      "name": "西部利得事件驱动股票A",
      "type": "股票型",
      "maxDrawdown": 2.82,
      "sharpe": -2.87,
      "calmar": -2.87
    },
    {
      "code": "580008",
      "name": "东吴新产业精选股票A",
      "type": "股票型",
      "maxDrawdown": 9.07,
      "sharpe": -3.98,
      "calmar": -3.98
    },
    {
      "code": "540010",
      "name": "汇丰晋信科技先锋股票",
      "type": "股票型",
      "maxDrawdown": 12.03,
      "sharpe": -3.2,
      "calmar": -3.2
    },
    {
      "code": "540009",
      "name": "汇丰晋信消费红利股票",
      "type": "股票型",
      "maxDrawdown": 7.74,
      "sharpe": 2.02,
      "calmar": 2.02
    },
    {
      "code": "540008",
      "name": "汇丰晋信低碳先锋股票A",
      "type": "股票型",
      "maxDrawdown": 3.45,
      "sharpe": -3.15,
      "calmar": -3.15
    },
    {
      "code": "540007",
      "name": "汇丰晋信中小盘股票",
      "type": "股票型",
      "maxDrawdown": 1.29,
      "sharpe": -2.24,
      "calmar": -2.24
    },
    {
      "code": "540006",
      "name": "汇丰晋信大盘股票A",
      "type": "股票型",
      "maxDrawdown": 3.06,
      "sharpe": -0.31,
      "calmar": -0.31
    },
    {
      "code": "519975",
      "name": "长信量化中小盘股票A",
      "type": "股票型",
      "maxDrawdown": 1.46,
      "sharpe": -2.72,
      "calmar": -2.72
    },
    {
      "code": "519965",
      "name": "长信量化多策略股票A",
      "type": "股票型",
      "maxDrawdown": 3.25,
      "sharpe": -2.38,
      "calmar": -2.38
    },
    {
      "code": "519935",
      "name": "长信创新驱动股票A",
      "type": "股票型",
      "maxDrawdown": 3.99,
      "sharpe": -3.29,
      "calmar": -3.29
    },
    {
      "code": "519714",
      "name": "交银消费新驱动股票A",
      "type": "股票型",
      "maxDrawdown": 8.16,
      "sharpe": 1.59,
      "calmar": 1.59
    },
    {
      "code": "519673",
      "name": "银河康乐股票A",
      "type": "股票型",
      "maxDrawdown": 2.03,
      "sharpe": -0.96,
      "calmar": -0.96
    },
    {
      "code": "519606",
      "name": "国泰金鑫股票A",
      "type": "股票型",
      "maxDrawdown": 0.41,
      "sharpe": -8.97,
      "calmar": -8.97
    },
    {
      "code": "519193",
      "name": "万家消费成长A",
      "type": "股票型",
      "maxDrawdown": 4.33,
      "sharpe": 0.97,
      "calmar": 0.97
    },
    {
      "code": "501219",
      "name": "华夏智胜先锋股票(LOF)A",
      "type": "股票型",
      "maxDrawdown": 0.9,
      "sharpe": -2.9,
      "calmar": -2.9
    },
    {
      "code": "501201",
      "name": "红土创新科技创新股票(LOF)A",
      "type": "股票型",
      "maxDrawdown": 6.99,
      "sharpe": -5.1,
      "calmar": -5.1
    },
    {
      "code": "450009",
      "name": "国富中小盘股票A",
      "type": "股票型",
      "maxDrawdown": 1.88,
      "sharpe": 0.52,
      "calmar": 0.52
    },
    {
      "code": "399011",
      "name": "中海医疗保健主题股票A",
      "type": "股票型",
      "maxDrawdown": 1.98,
      "sharpe": 1.55,
      "calmar": 1.55
    },
    {
      "code": "376510",
      "name": "摩根大盘蓝筹股票A",
      "type": "股票型",
      "maxDrawdown": 4.63,
      "sharpe": 1.15,
      "calmar": 1.15
    },
    {
      "code": "360001",
      "name": "光大量化股票A",
      "type": "股票型",
      "maxDrawdown": 0.36,
      "sharpe": -0.8,
      "calmar": -0.8
    }
  ],
  "news": [
    {
      "title": "全岛封关运作近一年，海南自贸港如何为健康产业注入新动能？12月4日，在海南博鳌举行的2026新华健康产业高质量发展大会上，海南省政协副主席、党组副书记李国梁在致辞中表示，海南将持续用好自贸港政策，整合全省资源，以高水平开放赋能健康产业高质量发展，携手各方共建高水平国际健康岛。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "04:39",
      "impact": "neutral"
    },
    {
      "title": "记者12月8日获悉，工业和信息化部、国家发展改革委、农业农村部等五部门近日印发《乳制品产业提质升级指导意见》（以下简称《指导意见》），提出到2030年，乳业全面提质升级，核心竞争力进入世界先进行列。产业规模稳中有进，集中度持续优化，发展韧性和安全性明显增强，智能化、绿色化、融合化水平不断提升。年营业收入超100亿元企业达到10家，年营业收入超1000亿元企业2至3家。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "04:39",
      "impact": "neutral"
    },
    {
      "title": "编者按中共中央政治局12月7日召开会议，分析研究2027年经济工作。会议强调，要“加力稳就业、稳企业、稳市场、稳预期”。“四稳”最早于2025年4月召开的中共中央政治局会议提出。2025年12月召开的中共中央政治局会议要求“着力稳就业、稳企业、稳市场、稳预期”，12月7日会议提及“四稳”时强调“加力”，释放出更为积极的信号。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "04:39",
      "impact": "neutral"
    },
    {
      "title": "前11个月进出口总值49.8万亿元，同比增长20.8%，进口增速高出出口6.5个百分点；集成电路、3D打印机出口倍增，高技术产品出口增长超四成；11月当月进出口4.99万亿元，进出口总值连续9个月超过4万亿元……12月8日，海关总署发布今年前11个月外贸数据，多条主线共同勾勒出中国外贸的韧性底色。韧性首先体现在出口结构里。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "04:38",
      "impact": "neutral"
    },
    {
      "title": "记者12月8日获悉，日前，人力资源社会保障部等16部门印发《关于开展服务业发展促就业行动的通知》（下称《通知》），多措并举推动服务业就业实现质的有效提升和量的合理增长。在培育更多生产性服务业高质量就业岗位方面，《通知》提出，加快释放科技服务业就业潜力。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "04:38",
      "impact": "neutral"
    },
    {
      "title": "12月8日，记者从市场监管总局召开的专题新闻发布会上获悉，市场监管总局（国家标准委）近日印发《加快推进消费品国家标准升级工作方案（2026—2028年）》（下称《工作方案》）。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "04:38",
      "impact": "neutral"
    },
    {
      "title": "12月1日，中国－东盟自贸区3.0版升级议定书正式生效实施，将进一步推动中国与东盟经贸合作从“要素流动”向“规则协同”跃升，为进一步释放区域经贸合作潜力提供新的制度支撑。从泰国的智慧交通到越南的智慧口岸，从马来西亚的数字技术合作到印度尼西亚的绿色产业发展，中国与东盟经贸合作正向数字化、绿色化和产供链互联互通不断迈进。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "04:38",
      "impact": "neutral"
    },
    {
      "title": "海关总署12月8日发布的数据显示，今年前11个月，我国货物贸易进出口总值达到49.8万亿元，同比增长20.8%。其中，出口28.87万亿元，同比增长18.1%；进口20.93万亿元，同比增长24.6%。11月份，我国货物贸易进出口总值4.99万亿元，增长27.8%。其中，出口2.89万亿元，增长23.4%；进口2.1万亿元，增长34.3%。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "02:24",
      "impact": "neutral"
    },
    {
      "title": "中共中央政治局12月7日召开会议，分析研究2027年经济工作。多家券商研究人士对证券时报记者分享了最新的学习体会。机构关注“以进促稳”会议指出，明年经济工作要坚持稳中求进、以进促稳，保持宏观政策基本稳定，强化宏观政策与改革举措协同配合。德邦证券研究所所长、首席经济学家程强认为，本次会议政策基调由加力转向稳定。与7月会议相比，本次会议政策重心从增量刺激转向存量落地与协同配合。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "02:24",
      "impact": "neutral"
    },
    {
      "title": "海关总署12月8日发布的数据显示，今年前11个月，我国货物贸易进出口总值49.8万亿元，同比增长20.8%，延续良好增长态势。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "02:45",
      "impact": "neutral"
    }
  ],
  "sentimentIndex": {
    "score": 55,
    "label": "中性",
    "upDownRatio": "4,354/822",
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
