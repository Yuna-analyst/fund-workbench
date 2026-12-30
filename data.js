// 基金分析工作台 - 数据层
// 数据源: 腾讯行情 + 东方财富公开API
// 自动生成于 2026-12-30 21:25:11
// 交易日数据, 仅供参考
window.fundData = {
  "updateTime": "2026-12-30 21:25 · 收市",
  "marketStatus": "closed",
  "dataSource": "腾讯行情 + 东方财富",
  "tradingDate": "2026-12-30",
  "indices": [
    {
      "name": "上证指数",
      "code": "000001",
      "value": 3583.57,
      "change": 21.07,
      "changePct": "+0.59%",
      "high": 3591.59,
      "low": 3552.05,
      "volume": 441883803.0,
      "amount": 571047230000.0
    },
    {
      "name": "深证成指",
      "code": "399001",
      "value": 10324.18,
      "change": 6.37,
      "changePct": "+0.06%",
      "high": 10399.41,
      "low": 10220.18,
      "volume": 542339691.0,
      "amount": 679158680000.0
    },
    {
      "name": "创业板指",
      "code": "399006",
      "value": 2195.34,
      "change": -4.14,
      "changePct": "-0.19%",
      "high": 2217.32,
      "low": 2172.84,
      "volume": 140684297.0,
      "amount": 288524740000.0
    },
    {
      "name": "科创50",
      "code": "000688",
      "value": 1217.91,
      "change": 1.29,
      "changePct": "+0.11%",
      "high": 1232.59,
      "low": 1194.33,
      "volume": 8252580.0,
      "amount": 63186480000.0
    },
    {
      "name": "沪深300",
      "code": "000300",
      "value": 3950.52,
      "change": 38.51,
      "changePct": "+0.98%",
      "high": 3959.45,
      "low": 3901.5,
      "volume": 176418384.0,
      "amount": 360094700000.0
    },
    {
      "name": "中证500",
      "code": "000905",
      "value": 6311.39,
      "change": -4.62,
      "changePct": "-0.07%",
      "high": 6367.29,
      "low": 6245.53,
      "volume": 127261587.0,
      "amount": 204493490000.0
    }
  ],
  "marketKPIs": {
    "totalAmount": {
      "val": "2.17万亿",
      "label": "成交额",
      "rawAmount": 2166505320000.0,
      "change": ""
    },
    "upDown": {
      "val": "3,197/1,401",
      "label": "涨/跌家数",
      "rawUp": 3197,
      "rawDown": 1401,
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
    "totalInflow": 12.21,
    "totalOutflow": 0,
    "netFlow": 12.21,
    "netFlowTrend": [
      2.44,
      4.88,
      7.33,
      9.77,
      12.21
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
      "inflow": 4.23,
      "pct": 1.73
    },
    {
      "name": "白酒",
      "inflow": 1.82,
      "pct": 1.7
    },
    {
      "name": "有色",
      "inflow": 1.51,
      "pct": 1.33
    },
    {
      "name": "芯片",
      "inflow": 1.16,
      "pct": 0.26
    },
    {
      "name": "医药",
      "inflow": 0.97,
      "pct": 1.32
    },
    {
      "name": "创新药",
      "inflow": 0.89,
      "pct": 0.39
    },
    {
      "name": "煤炭",
      "inflow": 0.84,
      "pct": 1.94
    },
    {
      "name": "新能源车",
      "inflow": 0.35,
      "pct": 2.15
    },
    {
      "name": "钢铁",
      "inflow": 0.22,
      "pct": 1.42
    },
    {
      "name": "新能源",
      "inflow": 0.22,
      "pct": 1.14
    },
    {
      "name": "农业",
      "inflow": 0.09,
      "pct": 0.14
    },
    {
      "name": "计算机",
      "inflow": 0.07,
      "pct": 0.2
    },
    {
      "name": "食品",
      "inflow": 0.06,
      "pct": 1.47
    },
    {
      "name": "基建",
      "inflow": 0.01,
      "pct": 1.47
    },
    {
      "name": "半导体",
      "inflow": 0.0,
      "pct": 0.0
    },
    {
      "name": "医疗",
      "inflow": 0.0,
      "pct": 0.0
    },
    {
      "name": "电子",
      "inflow": 0.0,
      "pct": 0.0
    },
    {
      "name": "光伏",
      "inflow": -0.33,
      "pct": -0.33
    },
    {
      "name": "传媒",
      "inflow": -0.5,
      "pct": -0.14
    },
    {
      "name": "券商",
      "inflow": -2.07,
      "pct": -0.22
    }
  ],
  "sectors": [
    {
      "name": "新能源车",
      "code": "515030",
      "price": 1.233,
      "changePct": 2.15,
      "change": 0.026,
      "turnover": 1.16
    },
    {
      "name": "煤炭",
      "code": "515220",
      "price": 1.209,
      "changePct": 1.94,
      "change": 0.023,
      "turnover": 2.8
    },
    {
      "name": "银行",
      "code": "512800",
      "price": 0.94,
      "changePct": 1.73,
      "change": 0.016,
      "turnover": 14.09
    },
    {
      "name": "白酒",
      "code": "512690",
      "price": 0.479,
      "changePct": 1.7,
      "change": 0.008,
      "turnover": 6.06
    },
    {
      "name": "基建",
      "code": "516950",
      "price": 0.969,
      "changePct": 1.47,
      "change": 0.014,
      "turnover": 0.04
    },
    {
      "name": "食品",
      "code": "515710",
      "price": 0.552,
      "changePct": 1.47,
      "change": 0.008,
      "turnover": 0.2
    },
    {
      "name": "钢铁",
      "code": "515210",
      "price": 1.0,
      "changePct": 1.42,
      "change": 0.014,
      "turnover": 0.72
    },
    {
      "name": "有色",
      "code": "512400",
      "price": 1.296,
      "changePct": 1.33,
      "change": 0.017,
      "turnover": 5.02
    },
    {
      "name": "医药",
      "code": "512010",
      "price": 0.385,
      "changePct": 1.32,
      "change": 0.005,
      "turnover": 3.23
    },
    {
      "name": "新能源",
      "code": "516160",
      "price": 1.779,
      "changePct": 1.14,
      "change": 0.02,
      "turnover": 0.73
    },
    {
      "name": "创新药",
      "code": "159992",
      "price": 0.767,
      "changePct": 0.39,
      "change": 0.003,
      "turnover": 2.96
    },
    {
      "name": "芯片",
      "code": "159995",
      "price": 0.784,
      "changePct": 0.26,
      "change": 0.002,
      "turnover": 3.88
    },
    {
      "name": "计算机",
      "code": "512720",
      "price": 0.982,
      "changePct": 0.2,
      "change": 0.002,
      "turnover": 0.24
    },
    {
      "name": "农业",
      "code": "159825",
      "price": 0.701,
      "changePct": 0.14,
      "change": 0.001,
      "turnover": 0.29
    },
    {
      "name": "半导体",
      "code": "512480",
      "price": 0.725,
      "changePct": 0.0,
      "change": 0.0,
      "turnover": 7.14
    },
    {
      "name": "医疗",
      "code": "512170",
      "price": 0.334,
      "changePct": 0.0,
      "change": 0.0,
      "turnover": 2.71
    },
    {
      "name": "电子",
      "code": "515260",
      "price": 0.56,
      "changePct": 0.0,
      "change": 0.0,
      "turnover": 0.28
    },
    {
      "name": "传媒",
      "code": "512980",
      "price": 0.719,
      "changePct": -0.14,
      "change": -0.001,
      "turnover": 1.67
    },
    {
      "name": "券商",
      "code": "512000",
      "price": 0.458,
      "changePct": -0.22,
      "change": -0.001,
      "turnover": 6.9
    },
    {
      "name": "光伏",
      "code": "515790",
      "price": 0.599,
      "changePct": -0.33,
      "change": -0.002,
      "turnover": 1.1
    },
    {
      "name": "军工",
      "code": "512660",
      "price": 0.945,
      "changePct": -0.53,
      "change": -0.005,
      "turnover": 3.23
    },
    {
      "name": "游戏",
      "code": "516010",
      "price": 0.882,
      "changePct": -0.56,
      "change": -0.005,
      "turnover": 0.48
    },
    {
      "name": "云计算",
      "code": "516510",
      "price": 1.388,
      "changePct": -0.57,
      "change": -0.008,
      "turnover": 0.89
    },
    {
      "name": "人工智能",
      "code": "515980",
      "price": 0.737,
      "changePct": -0.81,
      "change": -0.006,
      "turnover": 0.78
    },
    {
      "name": "家电",
      "code": "159996",
      "price": 1.372,
      "changePct": -1.29,
      "change": -0.018,
      "turnover": 0.69
    },
    {
      "name": "地产",
      "code": "512200",
      "price": 0.958,
      "changePct": -1.34,
      "change": -0.013,
      "turnover": 1.09
    },
    {
      "name": "5G",
      "code": "515050",
      "price": 0.571,
      "changePct": -1.55,
      "change": -0.009,
      "turnover": 3.81
    },
    {
      "name": "通信",
      "code": "515880",
      "price": 0.368,
      "changePct": -1.6,
      "change": -0.006,
      "turnover": 14.94
    }
  ],
  "etfFlow": [
    {
      "name": "科创50ETF",
      "code": "588000",
      "price": 1.29,
      "changePct": 0.08,
      "amount": 65.88,
      "netFlow": 16.47
    },
    {
      "name": "沪深300ETF",
      "code": "510300",
      "price": 4.032,
      "changePct": 1.1,
      "amount": 47.68,
      "netFlow": 11.92
    },
    {
      "name": "上证50ETF",
      "code": "510050",
      "price": 2.876,
      "changePct": 1.52,
      "amount": 22.22,
      "netFlow": 5.55
    },
    {
      "name": "沪深300ETF",
      "code": "159919",
      "price": 4.151,
      "changePct": 0.95,
      "amount": 14.07,
      "netFlow": 3.52
    },
    {
      "name": "沪深300ETF",
      "code": "510310",
      "price": 3.917,
      "changePct": 1.08,
      "amount": 13.58,
      "netFlow": 3.4
    },
    {
      "name": "医药ETF",
      "code": "512010",
      "price": 0.385,
      "changePct": 1.32,
      "amount": 3.23,
      "netFlow": 0.81
    },
    {
      "name": "新能源ETF",
      "code": "516160",
      "price": 1.779,
      "changePct": 1.14,
      "amount": 0.73,
      "netFlow": 0.18
    },
    {
      "name": "券商ETF",
      "code": "512000",
      "price": 0.458,
      "changePct": -0.22,
      "amount": 6.9,
      "netFlow": -1.73
    },
    {
      "name": "半导体ETF",
      "code": "512480",
      "price": 0.725,
      "changePct": 0.0,
      "amount": 7.14,
      "netFlow": -1.78
    },
    {
      "name": "中证500ETF",
      "code": "510500",
      "price": 6.36,
      "changePct": 0.0,
      "amount": 21.73,
      "netFlow": -5.43
    }
  ],
  "nationalTeamETF": [
    {
      "name": "华泰柏瑞沪深300ETF",
      "code": "510300",
      "price": 4.032,
      "changePct": 1.1,
      "amount": 47.68,
      "share": "--",
      "shareChange": "--",
      "status": "正常"
    },
    {
      "name": "华夏上证50ETF",
      "code": "510050",
      "price": 2.876,
      "changePct": 1.52,
      "amount": 22.22,
      "share": "--",
      "shareChange": "--",
      "status": "正常"
    },
    {
      "name": "南方中证500ETF",
      "code": "510500",
      "price": 6.36,
      "changePct": 0.0,
      "amount": 21.73,
      "share": "--",
      "shareChange": "--",
      "status": "正常"
    },
    {
      "name": "嘉实沪深300ETF",
      "code": "159919",
      "price": 4.151,
      "changePct": 0.95,
      "amount": 14.07,
      "share": "--",
      "shareChange": "--",
      "status": "正常"
    },
    {
      "name": "易方达沪深300ETF",
      "code": "510310",
      "price": 3.917,
      "changePct": 1.08,
      "amount": 13.58,
      "share": "--",
      "shareChange": "--",
      "status": "正常"
    }
  ],
  "sectorCrowding": [
    {
      "name": "新能源车",
      "turnover": 1.16,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "煤炭",
      "turnover": 2.8,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "银行",
      "turnover": 14.09,
      "percentile": 55,
      "level": "中",
      "status": "适中"
    },
    {
      "name": "白酒",
      "turnover": 6.06,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "基建",
      "turnover": 0.04,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "食品",
      "turnover": 0.2,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "钢铁",
      "turnover": 0.72,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "有色",
      "turnover": 5.02,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "医药",
      "turnover": 3.23,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "新能源",
      "turnover": 0.73,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "创新药",
      "turnover": 2.96,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "芯片",
      "turnover": 3.88,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "计算机",
      "turnover": 0.24,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "农业",
      "turnover": 0.29,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "半导体",
      "turnover": 7.14,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "医疗",
      "turnover": 2.71,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "电子",
      "turnover": 0.28,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "传媒",
      "turnover": 1.67,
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
      "name": "光伏",
      "turnover": 1.1,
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
      "nav": 3.8659,
      "ret1w": -2.32,
      "ret1m": -2.56,
      "ret3m": -4.05,
      "ret6m": -12.61,
      "ret1y": -26.5,
      "ret2y": -5.12,
      "ret3y": 57.97
    },
    {
      "code": "580008",
      "name": "东吴新产业精选股票A",
      "type": "股票型",
      "nav": 2.0389,
      "ret1w": -0.64,
      "ret1m": -2.97,
      "ret3m": -18.34,
      "ret6m": -36.74,
      "ret1y": -52.88,
      "ret2y": -38.16,
      "ret3y": -11.72
    },
    {
      "code": "540010",
      "name": "汇丰晋信科技先锋股票",
      "type": "股票型",
      "nav": 2.8858,
      "ret1w": -2.67,
      "ret1m": -4.69,
      "ret3m": -23.32,
      "ret6m": -48.85,
      "ret1y": -58.67,
      "ret2y": -22.71,
      "ret3y": 46.63
    },
    {
      "code": "540009",
      "name": "汇丰晋信消费红利股票",
      "type": "股票型",
      "nav": 0.805,
      "ret1w": 0.93,
      "ret1m": -0.02,
      "ret3m": 5.71,
      "ret6m": 15.48,
      "ret1y": 24.92,
      "ret2y": 0.78,
      "ret3y": 3.75
    },
    {
      "code": "540008",
      "name": "汇丰晋信低碳先锋股票A",
      "type": "股票型",
      "nav": 1.6807,
      "ret1w": 0.18,
      "ret1m": -5.25,
      "ret3m": -8.97,
      "ret6m": -15.91,
      "ret1y": -28.99,
      "ret2y": -39.4,
      "ret3y": -26.5
    },
    {
      "code": "540007",
      "name": "汇丰晋信中小盘股票",
      "type": "股票型",
      "nav": 2.2917,
      "ret1w": -1.31,
      "ret1m": -5.61,
      "ret3m": -6.55,
      "ret6m": -15.41,
      "ret1y": -17.14,
      "ret2y": -36.66,
      "ret3y": -4.38
    },
    {
      "code": "540006",
      "name": "汇丰晋信大盘股票A",
      "type": "股票型",
      "nav": 5.3514,
      "ret1w": 1.4,
      "ret1m": 1.59,
      "ret3m": -0.13,
      "ret6m": 1.2,
      "ret1y": 6.24,
      "ret2y": -2.23,
      "ret3y": 30.2
    },
    {
      "code": "519975",
      "name": "长信量化中小盘股票A",
      "type": "股票型",
      "nav": 1.629,
      "ret1w": -0.55,
      "ret1m": -0.79,
      "ret3m": -1.09,
      "ret6m": -14.13,
      "ret1y": -25.51,
      "ret2y": -12.47,
      "ret3y": 17.53
    },
    {
      "code": "519965",
      "name": "长信量化多策略股票A",
      "type": "股票型",
      "nav": 1.0781,
      "ret1w": 0.25,
      "ret1m": -0.32,
      "ret3m": -5.94,
      "ret6m": -16.72,
      "ret1y": -28.57,
      "ret2y": -15.68,
      "ret3y": 0.71
    },
    {
      "code": "519935",
      "name": "长信创新驱动股票A",
      "type": "股票型",
      "nav": 2.412,
      "ret1w": -0.45,
      "ret1m": -0.37,
      "ret3m": -7.52,
      "ret6m": -23.79,
      "ret1y": -46.11,
      "ret2y": -0.86,
      "ret3y": 90.07
    },
    {
      "code": "519714",
      "name": "交银消费新驱动股票A",
      "type": "股票型",
      "nav": 1.237,
      "ret1w": 1.14,
      "ret1m": 0.41,
      "ret3m": 6.55,
      "ret6m": 12.56,
      "ret1y": 24.2,
      "ret2y": 2.06,
      "ret3y": -3.36
    },
    {
      "code": "519673",
      "name": "银河康乐股票A",
      "type": "股票型",
      "nav": 2.049,
      "ret1w": -1.87,
      "ret1m": -3.8,
      "ret3m": -2.38,
      "ret6m": -16.5,
      "ret1y": -7.74,
      "ret2y": -15.68,
      "ret3y": -2.57
    },
    {
      "code": "519606",
      "name": "国泰金鑫股票A",
      "type": "股票型",
      "nav": 1.2051,
      "ret1w": 0.8,
      "ret1m": -1.12,
      "ret3m": -14.42,
      "ret6m": -24.78,
      "ret1y": -54.03,
      "ret2y": -61.3,
      "ret3y": -40.41
    },
    {
      "code": "519193",
      "name": "万家消费成长A",
      "type": "股票型",
      "nav": 1.9334,
      "ret1w": 0.83,
      "ret1m": 0.06,
      "ret3m": 3.03,
      "ret6m": 2.58,
      "ret1y": 2.48,
      "ret2y": -3.54,
      "ret3y": -0.84
    },
    {
      "code": "501219",
      "name": "华夏智胜先锋股票(LOF)A",
      "type": "股票型",
      "nav": 1.3673,
      "ret1w": -0.29,
      "ret1m": -1.01,
      "ret3m": -3.91,
      "ret6m": -15.85,
      "ret1y": -25.1,
      "ret2y": -14.6,
      "ret3y": 14.65
    },
    {
      "code": "501201",
      "name": "红土创新科技创新股票(LOF)A",
      "type": "股票型",
      "nav": 1.2447,
      "ret1w": -2.17,
      "ret1m": -4.09,
      "ret3m": -18.37,
      "ret6m": -43.88,
      "ret1y": -65.14,
      "ret2y": -19.61,
      "ret3y": 29.16
    },
    {
      "code": "450009",
      "name": "国富中小盘股票A",
      "type": "股票型",
      "nav": 2.6533,
      "ret1w": 0.17,
      "ret1m": -0.17,
      "ret3m": 2.5,
      "ret6m": 0.5,
      "ret1y": 13.61,
      "ret2y": -0.71,
      "ret3y": 8.13
    },
    {
      "code": "399011",
      "name": "中海医疗保健主题股票A",
      "type": "股票型",
      "nav": 0.879,
      "ret1w": 0.34,
      "ret1m": -1.68,
      "ret3m": -5.38,
      "ret6m": -16.13,
      "ret1y": -11.66,
      "ret2y": -12.28,
      "ret3y": -14.58
    },
    {
      "code": "376510",
      "name": "摩根大盘蓝筹股票A",
      "type": "股票型",
      "nav": 2.5724,
      "ret1w": 1.07,
      "ret1m": 1.76,
      "ret3m": 6.8,
      "ret6m": 12.3,
      "ret1y": 19.38,
      "ret2y": 5.91,
      "ret3y": 18.05
    },
    {
      "code": "360001",
      "name": "光大量化股票A",
      "type": "股票型",
      "nav": 1.1507,
      "ret1w": -0.16,
      "ret1m": -0.92,
      "ret3m": -4.12,
      "ret6m": -11.22,
      "ret1y": -12.41,
      "ret2y": -4.26,
      "ret3y": 28.1
    },
    {
      "code": "970185",
      "name": "招商资管核心优势混合C",
      "type": "混合型",
      "nav": 0.9186,
      "ret1w": -0.13,
      "ret1m": -1.31,
      "ret3m": -7.97,
      "ret6m": -22.17,
      "ret1y": -38.8,
      "ret2y": -23.4,
      "ret3y": -3.23
    },
    {
      "code": "970184",
      "name": "招商资管核心优势混合A",
      "type": "混合型",
      "nav": 0.9785,
      "ret1w": -0.12,
      "ret1m": -1.3,
      "ret3m": -7.93,
      "ret6m": -22.08,
      "ret1y": -38.67,
      "ret2y": -23.1,
      "ret3y": -2.45
    },
    {
      "code": "970121",
      "name": "兴证资管金麒麟恒睿致远一年持有期混合C",
      "type": "混合型",
      "nav": 1.0291,
      "ret1w": 0.6,
      "ret1m": 0.11,
      "ret3m": 0.0,
      "ret6m": -3.58,
      "ret1y": -7.57,
      "ret2y": -4.47,
      "ret3y": -0.96
    },
    {
      "code": "970119",
      "name": "兴证资管金麒麟恒睿致远一年持有期混合A",
      "type": "混合型",
      "nav": 1.0056,
      "ret1w": 0.59,
      "ret1m": 0.12,
      "ret3m": 0.05,
      "ret6m": -3.43,
      "ret1y": -7.3,
      "ret2y": -3.9,
      "ret3y": 0.23
    },
    {
      "code": "970069",
      "name": "兴证资管金麒麟消费升级混合C",
      "type": "混合型",
      "nav": 0.7197,
      "ret1w": 1.04,
      "ret1m": 1.2,
      "ret3m": 4.26,
      "ret6m": 2.77,
      "ret1y": -0.24,
      "ret2y": -10.5,
      "ret3y": 2.13
    },
    {
      "code": "970067",
      "name": "兴证资管金麒麟消费升级混合A",
      "type": "混合型",
      "nav": 0.7391,
      "ret1w": 1.04,
      "ret1m": 1.19,
      "ret3m": 4.29,
      "ret6m": 2.9,
      "ret1y": 0.01,
      "ret2y": -10.04,
      "ret3y": 3.15
    },
    {
      "code": "959991",
      "name": "兴证资管金麒麟领先优势一年持有期混合A",
      "type": "混合型",
      "nav": 1.8173,
      "ret1w": -0.88,
      "ret1m": -1.69,
      "ret3m": -14.31,
      "ret6m": -31.82,
      "ret1y": -48.85,
      "ret2y": -13.64,
      "ret3y": 58.01
    },
    {
      "code": "952099",
      "name": "国泰海通君得鑫两年持有混合C",
      "type": "混合型",
      "nav": 2.1959,
      "ret1w": 0.02,
      "ret1m": -2.0,
      "ret3m": -4.68,
      "ret6m": -10.88,
      "ret1y": -20.99,
      "ret2y": -1.36,
      "ret3y": 40.16
    },
    {
      "code": "952035",
      "name": "国泰海通君得诚混合",
      "type": "混合型",
      "nav": 0.6817,
      "ret1w": -0.15,
      "ret1m": -1.15,
      "ret3m": -3.41,
      "ret6m": -4.23,
      "ret1y": -19.28,
      "ret2y": -19.18,
      "ret3y": -4.09
    },
    {
      "code": "952004",
      "name": "国泰海通君得明混合A",
      "type": "混合型",
      "nav": 3.7205,
      "ret1w": -0.46,
      "ret1m": -2.02,
      "ret3m": -5.8,
      "ret6m": -10.44,
      "ret1y": -28.36,
      "ret2y": 16.41,
      "ret3y": 74.75
    },
    {
      "code": "881007",
      "name": "招商资管智远成长混合C",
      "type": "混合型",
      "nav": 0.4287,
      "ret1w": 1.08,
      "ret1m": -0.28,
      "ret3m": -7.21,
      "ret6m": -13.69,
      "ret1y": -35.86,
      "ret2y": -9.79,
      "ret3y": 14.26
    },
    {
      "code": "880007",
      "name": "招商资管智远成长混合A",
      "type": "混合型",
      "nav": 0.4375,
      "ret1w": 1.09,
      "ret1m": -0.27,
      "ret3m": -7.17,
      "ret6m": -13.61,
      "ret1y": -35.73,
      "ret2y": -9.42,
      "ret3y": 15.16
    },
    {
      "code": "770001",
      "name": "德邦优化A",
      "type": "混合型",
      "nav": 1.2627,
      "ret1w": 0.38,
      "ret1m": 0.69,
      "ret3m": -0.46,
      "ret6m": -0.4,
      "ret1y": 1.76,
      "ret2y": -2.09,
      "ret3y": -0.96
    },
    {
      "code": "762001",
      "name": "国金国鑫发起A",
      "type": "混合型",
      "nav": 1.0784,
      "ret1w": 0.68,
      "ret1m": 0.43,
      "ret3m": 2.42,
      "ret6m": -2.45,
      "ret1y": -4.17,
      "ret2y": -8.08,
      "ret3y": 3.59
    },
    {
      "code": "750005",
      "name": "安信平稳增长混合A",
      "type": "混合型",
      "nav": 1.1633,
      "ret1w": 0.52,
      "ret1m": -0.28,
      "ret3m": -1.52,
      "ret6m": -11.87,
      "ret1y": -31.78,
      "ret2y": -22.16,
      "ret3y": -18.57
    },
    {
      "code": "750001",
      "name": "安信灵活配置混合A",
      "type": "混合型",
      "nav": 2.6336,
      "ret1w": -0.05,
      "ret1m": 0.02,
      "ret3m": -6.94,
      "ret6m": -9.79,
      "ret1y": -9.76,
      "ret2y": -9.02,
      "ret3y": 22.41
    },
    {
      "code": "740001",
      "name": "长安宏观策略混合A",
      "type": "混合型",
      "nav": 2.034,
      "ret1w": -0.59,
      "ret1m": -0.93,
      "ret3m": -13.85,
      "ret6m": -35.26,
      "ret1y": -59.43,
      "ret2y": -17.82,
      "ret3y": 61.81
    },
    {
      "code": "730002",
      "name": "方正富邦红利精选混合A",
      "type": "混合型",
      "nav": 1.6456,
      "ret1w": 1.18,
      "ret1m": 2.25,
      "ret3m": 4.39,
      "ret6m": 8.36,
      "ret1y": 20.76,
      "ret2y": 12.34,
      "ret3y": 10.18
    },
    {
      "code": "730001",
      "name": "方正富邦创新动力混合A",
      "type": "混合型",
      "nav": 0.4737,
      "ret1w": -1.52,
      "ret1m": 0.17,
      "ret3m": -11.03,
      "ret6m": -18.12,
      "ret1y": -44.58,
      "ret2y": -22.15,
      "ret3y": -20.55
    },
    {
      "code": "720001",
      "name": "财通价值动量混合A",
      "type": "混合型",
      "nav": 7.724,
      "ret1w": -2.22,
      "ret1m": -1.66,
      "ret3m": -19.68,
      "ret6m": -43.23,
      "ret1y": -58.79,
      "ret2y": -7.73,
      "ret3y": 65.04
    },
    {
      "code": "970205",
      "name": "兴证资管金麒麟兴享增利六个月持有期债券C",
      "type": "债券型",
      "nav": 1.0395,
      "ret1w": 0.09,
      "ret1m": 0.07,
      "ret3m": -0.73,
      "ret6m": -2.02,
      "ret1y": -4.43,
      "ret2y": -1.86,
      "ret3y": 0.48
    },
    {
      "code": "970204",
      "name": "兴证资管金麒麟兴享增利六个月持有期债券A",
      "type": "债券型",
      "nav": 1.0873,
      "ret1w": 0.08,
      "ret1m": 0.07,
      "ret3m": -0.7,
      "ret6m": -1.99,
      "ret1y": -4.35,
      "ret2y": -1.66,
      "ret3y": 1.09
    },
    {
      "code": "970182",
      "name": "招商资管招朝鑫中短债债券C",
      "type": "债券型",
      "nav": 1.0688,
      "ret1w": 0.03,
      "ret1m": 0.07,
      "ret3m": 0.21,
      "ret6m": 0.26,
      "ret1y": 0.63,
      "ret2y": 1.48,
      "ret3y": 2.34
    },
    {
      "code": "970170",
      "name": "兴证资管金麒麟悦享添利30天滚动持有债券C",
      "type": "债券型",
      "nav": 1.1029,
      "ret1w": 0.01,
      "ret1m": 0.05,
      "ret3m": 0.14,
      "ret6m": 0.25,
      "ret1y": 0.58,
      "ret2y": 1.44,
      "ret3y": 3.49
    },
    {
      "code": "970168",
      "name": "兴证资管金麒麟悦享添利30天滚动持有债券A",
      "type": "债券型",
      "nav": 1.1131,
      "ret1w": 0.02,
      "ret1m": 0.05,
      "ret3m": 0.15,
      "ret6m": 0.3,
      "ret1y": 0.69,
      "ret2y": 1.65,
      "ret3y": 3.92
    },
    {
      "code": "970166",
      "name": "招商资管增益添彩一个月持有期中短债债券C",
      "type": "债券型",
      "nav": 1.0808,
      "ret1w": 0.02,
      "ret1m": 0.06,
      "ret3m": 0.24,
      "ret6m": 0.38,
      "ret1y": 0.71,
      "ret2y": 1.43,
      "ret3y": 2.15
    },
    {
      "code": "970165",
      "name": "招商资管增益添彩一个月持有期中短债债券A",
      "type": "债券型",
      "nav": 1.0964,
      "ret1w": 0.02,
      "ret1m": 0.06,
      "ret3m": 0.27,
      "ret6m": 0.46,
      "ret1y": 0.86,
      "ret2y": 1.74,
      "ret3y": 2.79
    },
    {
      "code": "952320",
      "name": "国泰海通君得盈债券C",
      "type": "债券型",
      "nav": 0.9938,
      "ret1w": 0.22,
      "ret1m": 0.18,
      "ret3m": -1.32,
      "ret6m": -5.51,
      "ret1y": -11.11,
      "ret2y": -2.84,
      "ret3y": 1.68
    },
    {
      "code": "952024",
      "name": "国泰海通君得盛债券A",
      "type": "债券型",
      "nav": 1.1372,
      "ret1w": -0.08,
      "ret1m": -0.29,
      "ret3m": -1.86,
      "ret6m": -6.09,
      "ret1y": -11.36,
      "ret2y": -5.99,
      "ret3y": -4.15
    },
    {
      "code": "952020",
      "name": "国泰海通君得盈债券A",
      "type": "债券型",
      "nav": 1.0014,
      "ret1w": 0.22,
      "ret1m": 0.19,
      "ret3m": -1.28,
      "ret6m": -5.41,
      "ret1y": -10.93,
      "ret2y": -2.46,
      "ret3y": 2.51
    },
    {
      "code": "952001",
      "name": "国泰海通君得利短债A",
      "type": "债券型",
      "nav": 1.0445,
      "ret1w": 0.01,
      "ret1m": 0.02,
      "ret3m": 0.09,
      "ret6m": 0.07,
      "ret1y": 0.49,
      "ret2y": 1.45,
      "ret3y": 3.05
    },
    {
      "code": "890011",
      "name": "长江聚利债券型A",
      "type": "债券型",
      "nav": 1.0891,
      "ret1w": 0.12,
      "ret1m": 0.26,
      "ret3m": -1.46,
      "ret6m": -5.97,
      "ret1y": -9.94,
      "ret2y": -8.63,
      "ret3y": -2.31
    },
    {
      "code": "890005",
      "name": "长江尊利债券A",
      "type": "债券型",
      "nav": 1.2021,
      "ret1w": 0.23,
      "ret1m": 0.11,
      "ret3m": 0.22,
      "ret6m": -0.22,
      "ret1y": -1.93,
      "ret2y": 0.19,
      "ret3y": 8.52
    },
    {
      "code": "881013",
      "name": "招商资管智远增利债券C",
      "type": "债券型",
      "nav": 1.1134,
      "ret1w": -0.05,
      "ret1m": -0.17,
      "ret3m": -0.62,
      "ret6m": -1.62,
      "ret1y": -5.02,
      "ret2y": -0.43,
      "ret3y": 5.39
    },
    {
      "code": "881012",
      "name": "招商资管智远增利债券A",
      "type": "债券型",
      "nav": 1.1848,
      "ret1w": -0.05,
      "ret1m": -0.16,
      "ret3m": -0.59,
      "ret6m": -1.52,
      "ret1y": -4.82,
      "ret2y": -0.03,
      "ret3y": 6.27
    },
    {
      "code": "539002",
      "name": "建信新兴市场混合(QDII)A",
      "type": "QDII",
      "nav": 1.748,
      "ret1w": -0.74,
      "ret1m": -0.29,
      "ret3m": 5.56,
      "ret6m": -30.16,
      "ret1y": -36.9,
      "ret2y": 21.64,
      "ret3y": 68.24
    },
    {
      "code": "519696",
      "name": "交银环球精选混合(QDII)A",
      "type": "QDII",
      "nav": 2.8673,
      "ret1w": -0.17,
      "ret1m": 0.72,
      "ret3m": 1.96,
      "ret6m": -4.56,
      "ret1y": -1.1,
      "ret2y": 3.11,
      "ret3y": 22.66
    },
    {
      "code": "501312",
      "name": "华宝海外科技股票(QDII-LOF)A",
      "type": "QDII",
      "nav": 2.1346,
      "ret1w": -0.57,
      "ret1m": -0.25,
      "ret3m": 5.54,
      "ret6m": -14.25,
      "ret1y": -11.09,
      "ret2y": 5.56,
      "ret3y": 28.71
    },
    {
      "code": "501226",
      "name": "长城全球新能源车股票发起式(QDII)A",
      "type": "QDII",
      "nav": 2.1256,
      "ret1w": -0.86,
      "ret1m": 0.24,
      "ret3m": 0.41,
      "ret6m": -22.17,
      "ret1y": -30.01,
      "ret2y": 8.69,
      "ret3y": 39.43
    },
    {
      "code": "486002",
      "name": "工银全球精选股票(QDII)",
      "type": "QDII",
      "nav": 4.247,
      "ret1w": -0.21,
      "ret1m": 0.76,
      "ret3m": 0.43,
      "ret6m": -6.6,
      "ret1y": -8.19,
      "ret2y": -4.58,
      "ret3y": 6.55
    },
    {
      "code": "457001",
      "name": "国富亚洲机会股票(QDII)A",
      "type": "QDII",
      "nav": 2.094,
      "ret1w": 1.53,
      "ret1m": -0.86,
      "ret3m": 1.63,
      "ret6m": -27.99,
      "ret1y": -33.28,
      "ret2y": 16.36,
      "ret3y": 76.77
    },
    {
      "code": "378546",
      "name": "摩根全球天然资源混合(QDII)A",
      "type": "QDII",
      "nav": 1.4191,
      "ret1w": 0.42,
      "ret1m": 1.42,
      "ret3m": 1.52,
      "ret6m": -7.76,
      "ret1y": 3.27,
      "ret2y": 7.97,
      "ret3y": 48.53
    },
    {
      "code": "378006",
      "name": "摩根全球新兴市场混合(QDII)A",
      "type": "QDII",
      "nav": 1.4904,
      "ret1w": 0.96,
      "ret1m": 1.16,
      "ret3m": 0.67,
      "ret6m": -14.18,
      "ret1y": -12.8,
      "ret2y": 3.53,
      "ret3y": 34.85
    },
    {
      "code": "377016",
      "name": "摩根亚太优势混合(QDII)A",
      "type": "QDII",
      "nav": 1.1213,
      "ret1w": 1.13,
      "ret1m": 0.77,
      "ret3m": 0.75,
      "ret6m": -13.32,
      "ret1y": -14.91,
      "ret2y": -4.17,
      "ret3y": 16.26
    },
    {
      "code": "320017",
      "name": "诺安全球收益不动产(QDII)A",
      "type": "QDII",
      "nav": 1.319,
      "ret1w": -0.68,
      "ret1m": 1.15,
      "ret3m": 2.57,
      "ret6m": 7.5,
      "ret1y": -1.57,
      "ret2y": 8.47,
      "ret3y": -0.68
    },
    {
      "code": "270023",
      "name": "广发全球精选股票(QDII)人民币A",
      "type": "QDII",
      "nav": 5.1576,
      "ret1w": -0.46,
      "ret1m": 0.11,
      "ret3m": 2.99,
      "ret6m": -19.47,
      "ret1y": -29.76,
      "ret2y": 9.77,
      "ret3y": 29.02
    },
    {
      "code": "241001",
      "name": "华宝海外中国成长混合",
      "type": "QDII",
      "nav": 1.274,
      "ret1w": 0.55,
      "ret1m": -1.24,
      "ret3m": 2.82,
      "ret6m": -13.33,
      "ret1y": -27.9,
      "ret2y": -10.34,
      "ret3y": 18.62
    },
    {
      "code": "206011",
      "name": "鹏华美国房地产(QDII)",
      "type": "QDII",
      "nav": 0.9,
      "ret1w": -0.55,
      "ret1m": 1.12,
      "ret3m": -0.33,
      "ret6m": 3.93,
      "ret1y": -5.76,
      "ret2y": 1.58,
      "ret3y": -9.27
    },
    {
      "code": "206006",
      "name": "鹏华全球中短债债券A类人民币(QDII)",
      "type": "QDII",
      "nav": 0.5361,
      "ret1w": -0.09,
      "ret1m": -0.09,
      "ret3m": -0.45,
      "ret6m": -1.0,
      "ret1y": -3.35,
      "ret2y": -5.37,
      "ret3y": 0.53
    },
    {
      "code": "202801",
      "name": "南方全球精选配置股票(QDII-FOF)A(人民币)",
      "type": "QDII",
      "nav": 0.9235,
      "ret1w": -0.05,
      "ret1m": 0.44,
      "ret3m": 0.32,
      "ret6m": -7.28,
      "ret1y": -9.71,
      "ret2y": -6.85,
      "ret3y": 4.96
    },
    {
      "code": "952303",
      "name": "国泰海通中债1-3年政金债C",
      "type": "指数型",
      "nav": 1.0181,
      "ret1w": 0.03,
      "ret1m": 0.12,
      "ret3m": 0.51,
      "ret6m": 0.81,
      "ret1y": 1.3,
      "ret2y": 2.88,
      "ret3y": 3.25
    },
    {
      "code": "952003",
      "name": "国泰海通中债1-3年政金债A",
      "type": "指数型",
      "nav": 1.0058,
      "ret1w": 0.03,
      "ret1m": 0.13,
      "ret3m": 0.53,
      "ret6m": 0.83,
      "ret1y": 1.31,
      "ret2y": 2.95,
      "ret3y": 3.41
    },
    {
      "code": "740101",
      "name": "长安沪深300非周期A",
      "type": "指数型",
      "nav": 1.167,
      "ret1w": 0.69,
      "ret1m": -0.17,
      "ret3m": -5.96,
      "ret6m": -13.04,
      "ret1y": -27.78,
      "ret2y": -18.05,
      "ret3y": -5.2
    },
    {
      "code": "700002",
      "name": "平安深证300指数增强",
      "type": "指数型",
      "nav": 2.13,
      "ret1w": 0.19,
      "ret1m": -0.7,
      "ret3m": -6.95,
      "ret6m": -19.56,
      "ret1y": -33.75,
      "ret2y": -22.29,
      "ret3y": -0.05
    },
    {
      "code": "690008",
      "name": "民生中证内地资源主题指数A",
      "type": "指数型",
      "nav": 1.3801,
      "ret1w": 1.36,
      "ret1m": -0.27,
      "ret3m": -0.03,
      "ret6m": -11.84,
      "ret1y": -15.38,
      "ret2y": -14.77,
      "ret3y": 31.31
    },
    {
      "code": "673101",
      "name": "西部利得沪深300指数C",
      "type": "指数型",
      "nav": 1.8145,
      "ret1w": 1.0,
      "ret1m": 1.04,
      "ret3m": -2.9,
      "ret6m": -11.94,
      "ret1y": -20.84,
      "ret2y": -9.38,
      "ret3y": 4.68
    },
    {
      "code": "673100",
      "name": "西部利得沪深300指数A",
      "type": "指数型",
      "nav": 1.8689,
      "ret1w": 1.01,
      "ret1m": 1.05,
      "ret3m": -2.87,
      "ret6m": -11.86,
      "ret1y": -20.67,
      "ret2y": -9.02,
      "ret3y": 5.52
    },
    {
      "code": "660011",
      "name": "农银中证500指数A",
      "type": "指数型",
      "nav": 1.6495,
      "ret1w": -0.04,
      "ret1m": -0.89,
      "ret3m": -3.57,
      "ret6m": -14.25,
      "ret1y": -28.71,
      "ret2y": -14.01,
      "ret3y": 8.44
    },
    {
      "code": "660008",
      "name": "农银沪深300指数A",
      "type": "指数型",
      "nav": 1.5592,
      "ret1w": 0.93,
      "ret1m": 0.51,
      "ret3m": -3.78,
      "ret6m": -8.73,
      "ret1y": -19.11,
      "ret2y": -13.13,
      "ret3y": 1.62
    },
    {
      "code": "590007",
      "name": "中邮中证500指数增强A",
      "type": "指数型",
      "nav": 1.4105,
      "ret1w": 0.12,
      "ret1m": -0.58,
      "ret3m": -2.48,
      "ret6m": -8.53,
      "ret1y": -12.75,
      "ret2y": -7.48,
      "ret3y": 15.85
    },
    {
      "code": "585001",
      "name": "东吴中证新兴指数",
      "type": "指数型",
      "nav": 1.3912,
      "ret1w": 0.46,
      "ret1m": -0.83,
      "ret3m": -11.43,
      "ret6m": -23.78,
      "ret1y": -43.28,
      "ret2y": -23.67,
      "ret3y": -0.54
    },
    {
      "code": "540012",
      "name": "汇丰晋信恒生龙头指数A",
      "type": "指数型",
      "nav": 2.01,
      "ret1w": 1.46,
      "ret1m": 1.28,
      "ret3m": -0.94,
      "ret6m": -2.38,
      "ret1y": -0.76,
      "ret2y": -9.1,
      "ret3y": 4.48
    },
    {
      "code": "539003",
      "name": "建信富时100指数(QDII)A人民币",
      "type": "指数型",
      "nav": 1.4565,
      "ret1w": null,
      "ret1m": 1.08,
      "ret3m": -0.28,
      "ret6m": -0.95,
      "ret1y": 0.14,
      "ret2y": 2.19,
      "ret3y": 29.0
    },
    {
      "code": "539001",
      "name": "建信纳斯达克100指数(QDII)A人民币",
      "type": "指数型",
      "nav": 3.2279,
      "ret1w": -0.57,
      "ret1m": 0.39,
      "ret3m": 3.41,
      "ret6m": -8.39,
      "ret1y": -7.64,
      "ret2y": 2.88,
      "ret3y": 16.83
    },
    {
      "code": "530018",
      "name": "建信深证100指数增强",
      "type": "指数型",
      "nav": 2.0888,
      "ret1w": 0.39,
      "ret1m": -0.33,
      "ret3m": -7.46,
      "ret6m": -18.94,
      "ret1y": -34.06,
      "ret2y": -22.06,
      "ret3y": -1.43
    },
    {
      "code": "970195",
      "name": "兴证资管金麒麟3个月(FOF)C",
      "type": "XZZGJQL3GYFOFC",
      "nav": 0.9236,
      "ret1w": -0.82,
      "ret1m": -3.0,
      "ret3m": -1.92,
      "ret6m": -18.16,
      "ret1y": -32.08,
      "ret2y": -18.24,
      "ret3y": 4.13
    },
    {
      "code": "970194",
      "name": "兴证资管金麒麟3个月(FOF)A",
      "type": "XZZGJQL3GYFOFA",
      "nav": 0.9273,
      "ret1w": -0.81,
      "ret1m": -2.99,
      "ret3m": -1.89,
      "ret6m": -18.0,
      "ret1y": -31.83,
      "ret2y": -18.03,
      "ret3y": 3.85
    },
    {
      "code": "952313",
      "name": "国泰海通君得益三个月持有混合(FOF)C",
      "type": "GTHTJDYSGYCYHHFOFC",
      "nav": 1.1922,
      "ret1w": 0.24,
      "ret1m": -1.14,
      "ret3m": -0.79,
      "ret6m": -12.01,
      "ret1y": -25.78,
      "ret2y": -14.1,
      "ret3y": 4.18
    },
    {
      "code": "952013",
      "name": "国泰海通君得益三个月持有混合(FOF)A",
      "type": "GTHTJDYSGYCYHHFOFA",
      "nav": 1.221,
      "ret1w": 0.23,
      "ret1m": -1.13,
      "ret3m": -0.76,
      "ret6m": -11.92,
      "ret1y": -25.63,
      "ret2y": -13.76,
      "ret3y": 5.01
    },
    {
      "code": "890008",
      "name": "长江智选3个月持有混合(FOF)A",
      "type": "CJZX3GYCYHHFOFA",
      "nav": 1.5801,
      "ret1w": 0.48,
      "ret1m": -4.89,
      "ret3m": -3.59,
      "ret6m": -18.17,
      "ret1y": -39.73,
      "ret2y": -18.05,
      "ret3y": 9.12
    },
    {
      "code": "881011",
      "name": "招商资管睿丰三个月持有期债券C",
      "type": "ZSZGRFSGYCYQZQC",
      "nav": 1.1501,
      "ret1w": 0.1,
      "ret1m": -0.07,
      "ret3m": -0.17,
      "ret6m": -0.96,
      "ret1y": -1.73,
      "ret2y": -0.15,
      "ret3y": 2.97
    },
    {
      "code": "881010",
      "name": "招商资管睿丰三个月持有期债券A",
      "type": "ZSZGRFSGYCYQZQA",
      "nav": 1.1709,
      "ret1w": 0.1,
      "ret1m": -0.06,
      "ret3m": -0.15,
      "ret6m": -0.88,
      "ret1y": -1.57,
      "ret2y": 0.15,
      "ret3y": 3.6
    },
    {
      "code": "880002",
      "name": "招商资管招朝鑫中短债债券A",
      "type": "ZSZGZCXZDZZQA",
      "nav": 1.0899,
      "ret1w": 0.03,
      "ret1m": 0.07,
      "ret3m": 0.22,
      "ret6m": 0.33,
      "ret1y": 0.78,
      "ret2y": 1.78,
      "ret3y": 2.97
    },
    {
      "code": "750003",
      "name": "安信目标收益债券C",
      "type": "AXMBSYZQC",
      "nav": 1.4118,
      "ret1w": 0.04,
      "ret1m": 0.06,
      "ret3m": 0.28,
      "ret6m": 0.12,
      "ret1y": 0.21,
      "ret2y": 0.53,
      "ret3y": 2.68
    },
    {
      "code": "750002",
      "name": "安信目标收益债券A",
      "type": "AXMBSYZQA",
      "nav": 1.466,
      "ret1w": 0.03,
      "ret1m": 0.07,
      "ret3m": 0.31,
      "ret6m": 0.23,
      "ret1y": 0.41,
      "ret2y": 0.93,
      "ret3y": 3.5
    },
    {
      "code": "720003",
      "name": "财通收益增强债券A",
      "type": "CTSYZQZQA",
      "nav": 1.722,
      "ret1w": -0.01,
      "ret1m": -1.97,
      "ret3m": -8.43,
      "ret6m": -16.52,
      "ret1y": -23.85,
      "ret2y": -3.1,
      "ret3y": 19.33
    },
    {
      "code": "720002",
      "name": "财通可转债债券A",
      "type": "CTKZZZQA",
      "nav": 0.905,
      "ret1w": 0.61,
      "ret1m": -2.51,
      "ret3m": -8.95,
      "ret6m": -22.59,
      "ret1y": -29.36,
      "ret2y": -21.24,
      "ret3y": -7.03
    }
  ],
  "fundHistories": {
    "671030": [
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
      },
      {
        "date": "2026-12-29",
        "nav": 3.9579
      },
      {
        "date": "2026-12-30",
        "nav": 3.8659
      }
    ],
    "580008": [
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
      },
      {
        "date": "2026-12-29",
        "nav": 2.052
      },
      {
        "date": "2026-12-30",
        "nav": 2.0389
      }
    ],
    "540010": [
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
      },
      {
        "date": "2026-12-29",
        "nav": 2.9651
      },
      {
        "date": "2026-12-30",
        "nav": 2.8858
      }
    ],
    "540009": [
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
      },
      {
        "date": "2026-12-29",
        "nav": 0.7976
      },
      {
        "date": "2026-12-30",
        "nav": 0.805
      }
    ],
    "540008": [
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
      },
      {
        "date": "2026-12-29",
        "nav": 1.6776
      },
      {
        "date": "2026-12-30",
        "nav": 1.6807
      }
    ],
    "540007": [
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
      },
      {
        "date": "2026-12-29",
        "nav": 2.3221
      },
      {
        "date": "2026-12-30",
        "nav": 2.2917
      }
    ],
    "540006": [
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
      },
      {
        "date": "2026-12-29",
        "nav": 5.2773
      },
      {
        "date": "2026-12-30",
        "nav": 5.3514
      }
    ],
    "519975": [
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
      },
      {
        "date": "2026-12-29",
        "nav": 1.638
      },
      {
        "date": "2026-12-30",
        "nav": 1.629
      }
    ],
    "519965": [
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
      },
      {
        "date": "2026-12-29",
        "nav": 1.0754
      },
      {
        "date": "2026-12-30",
        "nav": 1.0781
      }
    ],
    "519935": [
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
      },
      {
        "date": "2026-12-29",
        "nav": 2.423
      },
      {
        "date": "2026-12-30",
        "nav": 2.412
      }
    ],
    "519714": [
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
      },
      {
        "date": "2026-12-29",
        "nav": 1.223
      },
      {
        "date": "2026-12-30",
        "nav": 1.237
      }
    ],
    "519673": [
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
      },
      {
        "date": "2026-12-29",
        "nav": 2.088
      },
      {
        "date": "2026-12-30",
        "nav": 2.049
      }
    ],
    "519606": [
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
      },
      {
        "date": "2026-12-29",
        "nav": 1.1955
      },
      {
        "date": "2026-12-30",
        "nav": 1.2051
      }
    ],
    "519193": [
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
      },
      {
        "date": "2026-12-29",
        "nav": 1.9174
      },
      {
        "date": "2026-12-30",
        "nav": 1.9334
      }
    ],
    "501219": [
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
      },
      {
        "date": "2026-12-29",
        "nav": 1.3713
      },
      {
        "date": "2026-12-30",
        "nav": 1.3673
      }
    ],
    "501201": [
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
      },
      {
        "date": "2026-12-29",
        "nav": 1.2723
      },
      {
        "date": "2026-12-30",
        "nav": 1.2447
      }
    ],
    "450009": [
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
      },
      {
        "date": "2026-12-29",
        "nav": 2.6488
      },
      {
        "date": "2026-12-30",
        "nav": 2.6533
      }
    ],
    "399011": [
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
      },
      {
        "date": "2026-12-29",
        "nav": 0.876
      },
      {
        "date": "2026-12-30",
        "nav": 0.879
      }
    ],
    "376510": [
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
      },
      {
        "date": "2026-12-29",
        "nav": 2.5451
      },
      {
        "date": "2026-12-30",
        "nav": 2.5724
      }
    ],
    "360001": [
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
      },
      {
        "date": "2026-12-29",
        "nav": 1.1526
      },
      {
        "date": "2026-12-30",
        "nav": 1.1507
      }
    ],
    "970185": [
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
      },
      {
        "date": "2026-12-29",
        "nav": 0.9198
      },
      {
        "date": "2026-12-30",
        "nav": 0.9186
      }
    ],
    "970184": [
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
      },
      {
        "date": "2026-12-29",
        "nav": 0.9797
      },
      {
        "date": "2026-12-30",
        "nav": 0.9785
      }
    ],
    "970121": [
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
      },
      {
        "date": "2026-12-29",
        "nav": 1.023
      },
      {
        "date": "2026-12-30",
        "nav": 1.0291
      }
    ],
    "970119": [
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
      },
      {
        "date": "2026-12-29",
        "nav": 0.9997
      },
      {
        "date": "2026-12-30",
        "nav": 1.0056
      }
    ],
    "970069": [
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
      },
      {
        "date": "2026-12-29",
        "nav": 0.7123
      },
      {
        "date": "2026-12-30",
        "nav": 0.7197
      }
    ],
    "970067": [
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
      },
      {
        "date": "2026-12-29",
        "nav": 0.7315
      },
      {
        "date": "2026-12-30",
        "nav": 0.7391
      }
    ],
    "959991": [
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
      },
      {
        "date": "2026-12-29",
        "nav": 1.8334
      },
      {
        "date": "2026-12-30",
        "nav": 1.8173
      }
    ],
    "952099": [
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
      },
      {
        "date": "2026-12-29",
        "nav": 2.1954
      },
      {
        "date": "2026-12-30",
        "nav": 2.1959
      }
    ],
    "952035": [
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
      },
      {
        "date": "2026-12-29",
        "nav": 0.6827
      },
      {
        "date": "2026-12-30",
        "nav": 0.6817
      }
    ],
    "952004": [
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
      },
      {
        "date": "2026-12-29",
        "nav": 3.7377
      },
      {
        "date": "2026-12-30",
        "nav": 3.7205
      }
    ],
    "881007": [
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
      },
      {
        "date": "2026-12-29",
        "nav": 0.4241
      },
      {
        "date": "2026-12-30",
        "nav": 0.4287
      }
    ],
    "880007": [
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
      },
      {
        "date": "2026-12-29",
        "nav": 0.4328
      },
      {
        "date": "2026-12-30",
        "nav": 0.4375
      }
    ],
    "770001": [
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
      },
      {
        "date": "2026-12-29",
        "nav": 1.2579
      },
      {
        "date": "2026-12-30",
        "nav": 1.2627
      }
    ],
    "762001": [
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
      },
      {
        "date": "2026-12-29",
        "nav": 1.0711
      },
      {
        "date": "2026-12-30",
        "nav": 1.0784
      }
    ],
    "750005": [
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
      },
      {
        "date": "2026-12-29",
        "nav": 1.1573
      },
      {
        "date": "2026-12-30",
        "nav": 1.1633
      }
    ],
    "750001": [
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
      },
      {
        "date": "2026-12-29",
        "nav": 2.6349
      },
      {
        "date": "2026-12-30",
        "nav": 2.6336
      }
    ],
    "740001": [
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
      },
      {
        "date": "2026-12-29",
        "nav": 2.046
      },
      {
        "date": "2026-12-30",
        "nav": 2.034
      }
    ],
    "730002": [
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
      },
      {
        "date": "2026-12-29",
        "nav": 1.6264
      },
      {
        "date": "2026-12-30",
        "nav": 1.6456
      }
    ],
    "730001": [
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
      },
      {
        "date": "2026-12-29",
        "nav": 0.481
      },
      {
        "date": "2026-12-30",
        "nav": 0.4737
      }
    ],
    "720001": [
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
      },
      {
        "date": "2026-12-29",
        "nav": 7.899
      },
      {
        "date": "2026-12-30",
        "nav": 7.724
      }
    ]
  },
  "fundPremium": [
    {
      "code": "671030",
      "name": "西部利得事件驱动股票A",
      "type": "股票型",
      "discount": 0.13,
      "nav": 3.8659,
      "price": 3.8659,
      "signal": "正常"
    },
    {
      "code": "580008",
      "name": "东吴新产业精选股票A",
      "type": "股票型",
      "discount": 0.15,
      "nav": 2.0389,
      "price": 2.0389,
      "signal": "正常"
    },
    {
      "code": "540010",
      "name": "汇丰晋信科技先锋股票",
      "type": "股票型",
      "discount": 0.23,
      "nav": 2.8858,
      "price": 2.8858,
      "signal": "正常"
    },
    {
      "code": "540009",
      "name": "汇丰晋信消费红利股票",
      "type": "股票型",
      "discount": 0.0,
      "nav": 0.805,
      "price": 0.805,
      "signal": "正常"
    },
    {
      "code": "540008",
      "name": "汇丰晋信低碳先锋股票A",
      "type": "股票型",
      "discount": 0.26,
      "nav": 1.6807,
      "price": 1.6807,
      "signal": "正常"
    },
    {
      "code": "540007",
      "name": "汇丰晋信中小盘股票",
      "type": "股票型",
      "discount": 0.28,
      "nav": 2.2917,
      "price": 2.2917,
      "signal": "正常"
    },
    {
      "code": "540006",
      "name": "汇丰晋信大盘股票A",
      "type": "股票型",
      "discount": -0.08,
      "nav": 5.3514,
      "price": 5.3514,
      "signal": "正常"
    },
    {
      "code": "519975",
      "name": "长信量化中小盘股票A",
      "type": "股票型",
      "discount": 0.04,
      "nav": 1.629,
      "price": 1.629,
      "signal": "正常"
    },
    {
      "code": "519965",
      "name": "长信量化多策略股票A",
      "type": "股票型",
      "discount": 0.02,
      "nav": 1.0781,
      "price": 1.0781,
      "signal": "正常"
    },
    {
      "code": "519935",
      "name": "长信创新驱动股票A",
      "type": "股票型",
      "discount": 0.02,
      "nav": 2.412,
      "price": 2.412,
      "signal": "正常"
    },
    {
      "code": "519714",
      "name": "交银消费新驱动股票A",
      "type": "股票型",
      "discount": -0.02,
      "nav": 1.237,
      "price": 1.237,
      "signal": "正常"
    },
    {
      "code": "519673",
      "name": "银河康乐股票A",
      "type": "股票型",
      "discount": 0.19,
      "nav": 2.049,
      "price": 2.049,
      "signal": "正常"
    },
    {
      "code": "519606",
      "name": "国泰金鑫股票A",
      "type": "股票型",
      "discount": 0.06,
      "nav": 1.2051,
      "price": 1.2051,
      "signal": "正常"
    },
    {
      "code": "519193",
      "name": "万家消费成长A",
      "type": "股票型",
      "discount": -0.0,
      "nav": 1.9334,
      "price": 1.9334,
      "signal": "正常"
    },
    {
      "code": "501219",
      "name": "华夏智胜先锋股票(LOF)A",
      "type": "股票型",
      "discount": 0.05,
      "nav": 1.3673,
      "price": 1.3673,
      "signal": "正常"
    },
    {
      "code": "501201",
      "name": "红土创新科技创新股票(LOF)A",
      "type": "股票型",
      "discount": 0.2,
      "nav": 1.2447,
      "price": 1.2447,
      "signal": "正常"
    },
    {
      "code": "450009",
      "name": "国富中小盘股票A",
      "type": "股票型",
      "discount": 0.01,
      "nav": 2.6533,
      "price": 2.6533,
      "signal": "正常"
    },
    {
      "code": "399011",
      "name": "中海医疗保健主题股票A",
      "type": "股票型",
      "discount": 0.08,
      "nav": 0.879,
      "price": 0.879,
      "signal": "正常"
    },
    {
      "code": "376510",
      "name": "摩根大盘蓝筹股票A",
      "type": "股票型",
      "discount": -0.09,
      "nav": 2.5724,
      "price": 2.5724,
      "signal": "正常"
    },
    {
      "code": "360001",
      "name": "光大量化股票A",
      "type": "股票型",
      "discount": 0.05,
      "nav": 1.1507,
      "price": 1.1507,
      "signal": "正常"
    }
  ],
  "fundRiskMetrics": [
    {
      "code": "671030",
      "name": "西部利得事件驱动股票A",
      "type": "股票型",
      "maxDrawdown": 3.84,
      "sharpe": -3.51,
      "calmar": -3.51
    },
    {
      "code": "580008",
      "name": "东吴新产业精选股票A",
      "type": "股票型",
      "maxDrawdown": 4.46,
      "sharpe": -6.63,
      "calmar": -6.63
    },
    {
      "code": "540010",
      "name": "汇丰晋信科技先锋股票",
      "type": "股票型",
      "maxDrawdown": 7.04,
      "sharpe": -6.05,
      "calmar": -6.05
    },
    {
      "code": "540009",
      "name": "汇丰晋信消费红利股票",
      "type": "股票型",
      "maxDrawdown": 0.03,
      "sharpe": 4.96,
      "calmar": 4.96
    },
    {
      "code": "540008",
      "name": "汇丰晋信低碳先锋股票A",
      "type": "股票型",
      "maxDrawdown": 7.88,
      "sharpe": -2.83,
      "calmar": -2.83
    },
    {
      "code": "540007",
      "name": "汇丰晋信中小盘股票",
      "type": "股票型",
      "maxDrawdown": 8.42,
      "sharpe": -1.62,
      "calmar": -1.62
    },
    {
      "code": "540006",
      "name": "汇丰晋信大盘股票A",
      "type": "股票型",
      "maxDrawdown": 2.39,
      "sharpe": 0.95,
      "calmar": 0.95
    },
    {
      "code": "519975",
      "name": "长信量化中小盘股票A",
      "type": "股票型",
      "maxDrawdown": 1.19,
      "sharpe": -4.41,
      "calmar": -4.41
    },
    {
      "code": "519965",
      "name": "长信量化多策略股票A",
      "type": "股票型",
      "maxDrawdown": 0.48,
      "sharpe": -5.37,
      "calmar": -5.37
    },
    {
      "code": "519935",
      "name": "长信创新驱动股票A",
      "type": "股票型",
      "maxDrawdown": 0.55,
      "sharpe": -8.59,
      "calmar": -8.59
    },
    {
      "code": "519714",
      "name": "交银消费新驱动股票A",
      "type": "股票型",
      "maxDrawdown": 0.61,
      "sharpe": 4.47,
      "calmar": 4.47
    },
    {
      "code": "519673",
      "name": "银河康乐股票A",
      "type": "股票型",
      "maxDrawdown": 5.7,
      "sharpe": -0.88,
      "calmar": -0.88
    },
    {
      "code": "519606",
      "name": "国泰金鑫股票A",
      "type": "股票型",
      "maxDrawdown": 1.68,
      "sharpe": -8.83,
      "calmar": -8.83
    },
    {
      "code": "519193",
      "name": "万家消费成长A",
      "type": "股票型",
      "maxDrawdown": 0.09,
      "sharpe": 0.49,
      "calmar": 0.49
    },
    {
      "code": "501219",
      "name": "华夏智胜先锋股票(LOF)A",
      "type": "股票型",
      "maxDrawdown": 1.52,
      "sharpe": -4.18,
      "calmar": -4.18
    },
    {
      "code": "501201",
      "name": "红土创新科技创新股票(LOF)A",
      "type": "股票型",
      "maxDrawdown": 6.13,
      "sharpe": -7.17,
      "calmar": -7.17
    },
    {
      "code": "450009",
      "name": "国富中小盘股票A",
      "type": "股票型",
      "maxDrawdown": 0.26,
      "sharpe": 2.63,
      "calmar": 2.63
    },
    {
      "code": "399011",
      "name": "中海医疗保健主题股票A",
      "type": "股票型",
      "maxDrawdown": 2.52,
      "sharpe": -1.75,
      "calmar": -1.75
    },
    {
      "code": "376510",
      "name": "摩根大盘蓝筹股票A",
      "type": "股票型",
      "maxDrawdown": 2.64,
      "sharpe": 2.87,
      "calmar": 2.87
    },
    {
      "code": "360001",
      "name": "光大量化股票A",
      "type": "股票型",
      "maxDrawdown": 1.38,
      "sharpe": -2.1,
      "calmar": -2.1
    }
  ],
  "news": [
    {
      "title": "●本报记者王雪青12月30日，由中国证券报主办、北京基金小镇全面战略支持的2026先进制造业投资大会在安徽省合肥市举行。围绕“产融链动智造未来”的主题，来自股权投资机构、公募基金公司、证券公司、上市公司的嘉宾齐聚一堂，为先进制造业高质量发展建言献策，推动科技、产业、金融良性循环。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "05:21",
      "impact": "neutral"
    },
    {
      "title": "●本报记者林倩12月30日，在中国证券报主办、北京基金小镇全面战略支持的“2026先进制造业投资大会”上，华安证券党委书记、董事长章宏韬表示，先进制造业是安徽高质量发展的主战场，一直以来华安证券坚持“产业出题、资本答题、专业破题”，把服务先进制造业沉到一线、落到实处。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "05:20",
      "impact": "neutral"
    },
    {
      "title": "今日数据精选：个人消费贷贴息政策明确延长；2027年第一批“国补”来了",
      "tag": "快讯",
      "source": "东方财富",
      "time": "04:20",
      "impact": "neutral"
    },
    {
      "title": "中央经济工作会议部署“促进投资止跌回稳”，强调“加快推进‘十五五’规划109项重大工程项目和‘六张网’规划建设”。近日，中诚信国际研究院院长袁海霞在接受《经济参考报》记者专访时表示，下一步，要解决好项目筛选、资金匹配等核心问题，推动项目尽快形成实物工作量，提高实际投资效益。2026年以来，“六张网”相关规划和实施方案陆续出台，一批重大项目扎实推进。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "03:09",
      "impact": "neutral"
    },
    {
      "title": "政府账本，连着国计民生；企业账本，映照市场冷暖；家庭账本，装着万家灯火。三本账相互衔接、彼此影响，共同勾勒出中国经济大循环的运行图景。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "03:09",
      "impact": "neutral"
    },
    {
      "title": "岁月无声，山河有证。回望2026年，国际环境风高浪急，全球增长动能不足。中国经济顶压前行、向新向优，实现“十五五”良好开局。辽阔田野上，丰收图景筑牢大国粮仓；智能工厂里，机械臂划出产业升级的弧线；繁忙港口中，一艘艘货轮连接中国与世界。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "03:09",
      "impact": "neutral"
    },
    {
      "title": "财政部、国家发展改革委等六部门12月29日对外发布通知，明确自2027年1月1日起延续并优化实施财政金融协同促内需政策，中小微企业贷款贴息、设备更新贷款贴息、服务业经营主体贷款贴息、个人消费贷款贴息四项政策延续实施至2027年12月31日，中央财政同时向国家融资担保基金增加注资100亿元。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "03:09",
      "impact": "neutral"
    },
    {
      "title": "2026年前11个月，中国汽车出口首次突破1000万辆，新能源汽车出口占比连续6个月超过50%；11月份，新能源汽车渗透率突破70%，乘用车零售渗透率升至73%；全年出台10多项整车相关标准法规，对于质量、服务等方面的监管不断收紧……作为“十五五”规划的开局之年，2026年也是“汽车强国”建设走向落地的关键节点。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "03:09",
      "impact": "neutral"
    },
    {
      "title": "青岛高新区聚焦构建以生命健康为核心、新一代信息技术和智能制造为支柱、现代服务业为支撑，动态培育未来产业的“1+2+1”现代产业体系，正在成为山东新质生产力发展的强劲引擎。青岛市副市长、青岛高新区工委书记卞成近日接受《经济参考报》记者专访时表示，高新区将把发展新质生产力作为重要着力点，锚定中国康湾“产业核心承载区”“创新策源先导区”功能定位，持续夯实新质生产力产业底盘。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "03:08",
      "impact": "neutral"
    },
    {
      "title": "◎记者李雁争工业和信息化部等七部门12月30日对外发布《推动大中小企业协同融通发展三年行动计划（2027—2029年）》。这是“十五五”规划纲要明确“推动大中小企业协同融通发展”后，首份以协同融通为主题的专项行动计划。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "03:00",
      "impact": "neutral"
    }
  ],
  "sentimentIndex": {
    "score": 50,
    "label": "中性",
    "upDownRatio": "3,197/1,401",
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
