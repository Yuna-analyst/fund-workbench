// 基金分析工作台 - 数据层
// 数据源: 腾讯行情 + 东方财富公开API
// 自动生成于 2026-12-10 00:44:51
// 交易日数据, 仅供参考
window.fundData = {
  "updateTime": "2026-12-10 00:44 · 收市",
  "marketStatus": "closed",
  "dataSource": "腾讯行情 + 东方财富",
  "tradingDate": "2026-12-10",
  "indices": [
    {
      "name": "上证指数",
      "code": "000001",
      "value": 3635.07,
      "change": -4.52,
      "changePct": "-0.12%",
      "high": 3644.24,
      "low": 3613.72,
      "volume": 434697901.0,
      "amount": 685917040000.0
    },
    {
      "name": "深证成指",
      "code": "399001",
      "value": 10667.45,
      "change": -100.73,
      "changePct": "-0.94%",
      "high": 10754.4,
      "low": 10603.3,
      "volume": 539646249.0,
      "amount": 735905180000.0
    },
    {
      "name": "创业板指",
      "code": "399006",
      "value": 2304.29,
      "change": -31.55,
      "changePct": "-1.35%",
      "high": 2336.75,
      "low": 2289.77,
      "volume": 140637795.0,
      "amount": 320970390000.0
    },
    {
      "name": "科创50",
      "code": "000688",
      "value": 1381.0,
      "change": 14.84,
      "changePct": "+1.09%",
      "high": 1390.46,
      "low": 1348.26,
      "volume": 9704817.0,
      "amount": 99749830000.0
    },
    {
      "name": "沪深300",
      "code": "000300",
      "value": 3995.85,
      "change": -17.99,
      "changePct": "-0.45%",
      "high": 4004.77,
      "low": 3981.29,
      "volume": 161351786.0,
      "amount": 362830240000.0
    },
    {
      "name": "中证500",
      "code": "000905",
      "value": 6494.16,
      "change": -29.23,
      "changePct": "-0.45%",
      "high": 6532.1,
      "low": 6433.62,
      "volume": 140722344.0,
      "amount": 262369090000.0
    }
  ],
  "marketKPIs": {
    "totalAmount": {
      "val": "2.47万亿",
      "label": "成交额",
      "rawAmount": 2467741770000.0,
      "change": ""
    },
    "upDown": {
      "val": "2,704/1,648",
      "label": "涨/跌家数",
      "rawUp": 2704,
      "rawDown": 1648,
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
    "totalInflow": 4.03,
    "totalOutflow": 0,
    "netFlow": 4.03,
    "netFlowTrend": [
      0.81,
      1.61,
      2.42,
      3.22,
      4.03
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
      "name": "半导体",
      "inflow": 2.99,
      "pct": 0.24
    },
    {
      "name": "煤炭",
      "inflow": 1.1,
      "pct": 0.09
    },
    {
      "name": "人工智能",
      "inflow": 0.23,
      "pct": 0.26
    },
    {
      "name": "计算机",
      "inflow": 0.05,
      "pct": 0.1
    },
    {
      "name": "基建",
      "inflow": 0.01,
      "pct": 0.32
    },
    {
      "name": "芯片",
      "inflow": 0.0,
      "pct": 0.0
    },
    {
      "name": "农业",
      "inflow": -0.06,
      "pct": -0.69
    },
    {
      "name": "食品",
      "inflow": -0.08,
      "pct": -0.18
    },
    {
      "name": "钢铁",
      "inflow": -0.1,
      "pct": -0.79
    },
    {
      "name": "电子",
      "inflow": -0.11,
      "pct": -0.48
    },
    {
      "name": "新能源车",
      "inflow": -0.23,
      "pct": -0.75
    },
    {
      "name": "云计算",
      "inflow": -0.25,
      "pct": -0.62
    },
    {
      "name": "新能源",
      "inflow": -0.27,
      "pct": -0.71
    },
    {
      "name": "光伏",
      "inflow": -0.32,
      "pct": -0.61
    },
    {
      "name": "军工",
      "inflow": -0.59,
      "pct": -1.02
    },
    {
      "name": "传媒",
      "inflow": -0.85,
      "pct": -0.66
    },
    {
      "name": "有色",
      "inflow": -1.07,
      "pct": -0.9
    },
    {
      "name": "券商",
      "inflow": -1.29,
      "pct": -0.43
    },
    {
      "name": "白酒",
      "inflow": -1.61,
      "pct": -0.42
    },
    {
      "name": "银行",
      "inflow": -2.54,
      "pct": -0.33
    }
  ],
  "sectors": [
    {
      "name": "基建",
      "code": "516950",
      "price": 0.943,
      "changePct": 0.32,
      "change": 0.003,
      "turnover": 0.04
    },
    {
      "name": "人工智能",
      "code": "515980",
      "price": 0.786,
      "changePct": 0.26,
      "change": 0.002,
      "turnover": 0.78
    },
    {
      "name": "半导体",
      "code": "512480",
      "price": 0.827,
      "changePct": 0.24,
      "change": 0.002,
      "turnover": 9.97
    },
    {
      "name": "计算机",
      "code": "512720",
      "price": 1.018,
      "changePct": 0.1,
      "change": 0.001,
      "turnover": 0.18
    },
    {
      "name": "煤炭",
      "code": "515220",
      "price": 1.168,
      "changePct": 0.09,
      "change": 0.001,
      "turnover": 3.66
    },
    {
      "name": "芯片",
      "code": "159995",
      "price": 0.899,
      "changePct": 0.0,
      "change": 0.0,
      "turnover": 4.29
    },
    {
      "name": "食品",
      "code": "515710",
      "price": 0.549,
      "changePct": -0.18,
      "change": -0.001,
      "turnover": 0.28
    },
    {
      "name": "银行",
      "code": "512800",
      "price": 0.897,
      "changePct": -0.33,
      "change": -0.003,
      "turnover": 8.48
    },
    {
      "name": "白酒",
      "code": "512690",
      "price": 0.472,
      "changePct": -0.42,
      "change": -0.002,
      "turnover": 5.36
    },
    {
      "name": "券商",
      "code": "512000",
      "price": 0.462,
      "changePct": -0.43,
      "change": -0.002,
      "turnover": 4.31
    },
    {
      "name": "电子",
      "code": "515260",
      "price": 0.628,
      "changePct": -0.48,
      "change": -0.003,
      "turnover": 0.38
    },
    {
      "name": "光伏",
      "code": "515790",
      "price": 0.647,
      "changePct": -0.61,
      "change": -0.004,
      "turnover": 1.05
    },
    {
      "name": "云计算",
      "code": "516510",
      "price": 1.445,
      "changePct": -0.62,
      "change": -0.009,
      "turnover": 0.83
    },
    {
      "name": "传媒",
      "code": "512980",
      "price": 0.749,
      "changePct": -0.66,
      "change": -0.005,
      "turnover": 2.83
    },
    {
      "name": "农业",
      "code": "159825",
      "price": 0.718,
      "changePct": -0.69,
      "change": -0.005,
      "turnover": 0.2
    },
    {
      "name": "新能源",
      "code": "516160",
      "price": 1.818,
      "changePct": -0.71,
      "change": -0.013,
      "turnover": 0.89
    },
    {
      "name": "新能源车",
      "code": "515030",
      "price": 1.196,
      "changePct": -0.75,
      "change": -0.009,
      "turnover": 0.76
    },
    {
      "name": "钢铁",
      "code": "515210",
      "price": 1.0,
      "changePct": -0.79,
      "change": -0.008,
      "turnover": 0.35
    },
    {
      "name": "有色",
      "code": "512400",
      "price": 1.327,
      "changePct": -0.9,
      "change": -0.012,
      "turnover": 3.56
    },
    {
      "name": "军工",
      "code": "512660",
      "price": 0.968,
      "changePct": -1.02,
      "change": -0.01,
      "turnover": 1.98
    },
    {
      "name": "地产",
      "code": "512200",
      "price": 1.068,
      "changePct": -1.2,
      "change": -0.013,
      "turnover": 1.39
    },
    {
      "name": "游戏",
      "code": "516010",
      "price": 0.897,
      "changePct": -1.32,
      "change": -0.012,
      "turnover": 0.47
    },
    {
      "name": "创新药",
      "code": "159992",
      "price": 0.792,
      "changePct": -1.37,
      "change": -0.011,
      "turnover": 3.43
    },
    {
      "name": "医疗",
      "code": "512170",
      "price": 0.332,
      "changePct": -1.48,
      "change": -0.005,
      "turnover": 3.27
    },
    {
      "name": "家电",
      "code": "159996",
      "price": 1.41,
      "changePct": -1.61,
      "change": -0.023,
      "turnover": 0.52
    },
    {
      "name": "医药",
      "code": "512010",
      "price": 0.386,
      "changePct": -1.78,
      "change": -0.007,
      "turnover": 3.42
    },
    {
      "name": "通信",
      "code": "515880",
      "price": 0.404,
      "changePct": -1.94,
      "change": -0.008,
      "turnover": 17.05
    },
    {
      "name": "5G",
      "code": "515050",
      "price": 0.626,
      "changePct": -2.19,
      "change": -0.014,
      "turnover": 4.63
    }
  ],
  "etfFlow": [
    {
      "name": "科创50ETF",
      "code": "588000",
      "price": 1.463,
      "changePct": 1.04,
      "amount": 90.85,
      "netFlow": 22.71
    },
    {
      "name": "上证50ETF",
      "code": "510050",
      "price": 2.891,
      "changePct": 0.14,
      "amount": 13.01,
      "netFlow": 3.25
    },
    {
      "name": "半导体ETF",
      "code": "512480",
      "price": 0.827,
      "changePct": 0.24,
      "amount": 9.97,
      "netFlow": 2.49
    },
    {
      "name": "新能源ETF",
      "code": "516160",
      "price": 1.818,
      "changePct": -0.71,
      "amount": 0.89,
      "netFlow": -0.22
    },
    {
      "name": "医药ETF",
      "code": "512010",
      "price": 0.386,
      "changePct": -1.78,
      "amount": 3.42,
      "netFlow": -0.86
    },
    {
      "name": "券商ETF",
      "code": "512000",
      "price": 0.462,
      "changePct": -0.43,
      "amount": 4.31,
      "netFlow": -1.08
    },
    {
      "name": "沪深300ETF",
      "code": "159919",
      "price": 4.248,
      "changePct": -0.52,
      "amount": 4.56,
      "netFlow": -1.14
    },
    {
      "name": "沪深300ETF",
      "code": "510310",
      "price": 3.954,
      "changePct": -0.53,
      "amount": 4.97,
      "netFlow": -1.24
    },
    {
      "name": "沪深300ETF",
      "code": "510300",
      "price": 4.069,
      "changePct": -0.46,
      "amount": 21.02,
      "netFlow": -5.25
    },
    {
      "name": "中证500ETF",
      "code": "510500",
      "price": 6.532,
      "changePct": -0.41,
      "amount": 31.75,
      "netFlow": -7.94
    }
  ],
  "nationalTeamETF": [
    {
      "name": "华泰柏瑞沪深300ETF",
      "code": "510300",
      "price": 4.069,
      "changePct": -0.46,
      "amount": 21.02,
      "share": "--",
      "shareChange": "--",
      "status": "正常"
    },
    {
      "name": "华夏上证50ETF",
      "code": "510050",
      "price": 2.891,
      "changePct": 0.14,
      "amount": 13.01,
      "share": "--",
      "shareChange": "--",
      "status": "正常"
    },
    {
      "name": "南方中证500ETF",
      "code": "510500",
      "price": 6.532,
      "changePct": -0.41,
      "amount": 31.75,
      "share": "--",
      "shareChange": "--",
      "status": "正常"
    },
    {
      "name": "嘉实沪深300ETF",
      "code": "159919",
      "price": 4.248,
      "changePct": -0.52,
      "amount": 4.56,
      "share": "--",
      "shareChange": "--",
      "status": "正常"
    },
    {
      "name": "易方达沪深300ETF",
      "code": "510310",
      "price": 3.954,
      "changePct": -0.53,
      "amount": 4.97,
      "share": "--",
      "shareChange": "--",
      "status": "正常"
    }
  ],
  "sectorCrowding": [
    {
      "name": "基建",
      "turnover": 0.04,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "人工智能",
      "turnover": 0.78,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "半导体",
      "turnover": 9.97,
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
      "turnover": 3.66,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "芯片",
      "turnover": 4.29,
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
      "name": "银行",
      "turnover": 8.48,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "白酒",
      "turnover": 5.36,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "券商",
      "turnover": 4.31,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "电子",
      "turnover": 0.38,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "光伏",
      "turnover": 1.05,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "云计算",
      "turnover": 0.83,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "传媒",
      "turnover": 2.83,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "农业",
      "turnover": 0.2,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "新能源",
      "turnover": 0.89,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "新能源车",
      "turnover": 0.76,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "钢铁",
      "turnover": 0.35,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "有色",
      "turnover": 3.56,
      "percentile": 25,
      "level": "低",
      "status": "低拥挤"
    },
    {
      "name": "军工",
      "turnover": 1.98,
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
      "nav": 3.9718,
      "ret1w": 1.56,
      "ret1m": -1.42,
      "ret3m": -0.11,
      "ret6m": -14.38,
      "ret1y": -21.0,
      "ret2y": 0.22,
      "ret3y": 63.79
    },
    {
      "code": "580008",
      "name": "东吴新产业精选股票A",
      "type": "股票型",
      "nav": 2.694,
      "ret1w": -0.7,
      "ret1m": -7.46,
      "ret3m": -1.13,
      "ret6m": -36.09,
      "ret1y": -45.54,
      "ret2y": -31.47,
      "ret3y": -2.1
    },
    {
      "code": "540010",
      "name": "汇丰晋信科技先锋股票",
      "type": "股票型",
      "nav": 3.3412,
      "ret1w": -0.78,
      "ret1m": -10.41,
      "ret3m": 5.99,
      "ret6m": -43.15,
      "ret1y": -44.92,
      "ret2y": -8.63,
      "ret3y": 70.71
    },
    {
      "code": "540009",
      "name": "汇丰晋信消费红利股票",
      "type": "股票型",
      "nav": 0.7936,
      "ret1w": -1.1,
      "ret1m": 3.41,
      "ret3m": 2.96,
      "ret6m": 11.09,
      "ret1y": 19.14,
      "ret2y": 1.65,
      "ret3y": 6.37
    },
    {
      "code": "540008",
      "name": "汇丰晋信低碳先锋股票A",
      "type": "股票型",
      "nav": 1.7611,
      "ret1w": -0.76,
      "ret1m": -2.79,
      "ret3m": -14.46,
      "ret6m": -14.34,
      "ret1y": -25.52,
      "ret2y": -34.47,
      "ret3y": -29.79
    },
    {
      "code": "540007",
      "name": "汇丰晋信中小盘股票",
      "type": "股票型",
      "nav": 2.4401,
      "ret1w": -0.62,
      "ret1m": 0.45,
      "ret3m": -9.06,
      "ret6m": -11.01,
      "ret1y": -14.54,
      "ret2y": -28.85,
      "ret3y": -3.01
    },
    {
      "code": "540006",
      "name": "汇丰晋信大盘股票A",
      "type": "股票型",
      "nav": 5.1796,
      "ret1w": -0.73,
      "ret1m": -1.62,
      "ret3m": -4.1,
      "ret6m": -6.19,
      "ret1y": -3.79,
      "ret2y": -1.94,
      "ret3y": 24.75
    },
    {
      "code": "519975",
      "name": "长信量化中小盘股票A",
      "type": "股票型",
      "nav": 1.611,
      "ret1w": -0.98,
      "ret1m": -3.01,
      "ret3m": -3.36,
      "ret6m": -15.79,
      "ret1y": -19.37,
      "ret2y": -10.65,
      "ret3y": 20.13
    },
    {
      "code": "519965",
      "name": "长信量化多策略股票A",
      "type": "股票型",
      "nav": 1.1047,
      "ret1w": -1.0,
      "ret1m": -3.87,
      "ret3m": -1.78,
      "ret6m": -17.7,
      "ret1y": -19.65,
      "ret2y": -11.83,
      "ret3y": 5.07
    },
    {
      "code": "519935",
      "name": "长信创新驱动股票A",
      "type": "股票型",
      "nav": 2.453,
      "ret1w": -1.57,
      "ret1m": -5.54,
      "ret3m": -3.77,
      "ret6m": -26.75,
      "ret1y": -29.73,
      "ret2y": 3.94,
      "ret3y": 97.98
    },
    {
      "code": "519714",
      "name": "交银消费新驱动股票A",
      "type": "股票型",
      "nav": 1.208,
      "ret1w": -1.15,
      "ret1m": 3.42,
      "ret3m": 3.6,
      "ret6m": 7.57,
      "ret1y": 16.6,
      "ret2y": -1.15,
      "ret3y": -5.25
    },
    {
      "code": "519673",
      "name": "银河康乐股票A",
      "type": "股票型",
      "nav": 2.077,
      "ret1w": -1.14,
      "ret1m": -0.57,
      "ret3m": -8.26,
      "ret6m": -12.14,
      "ret1y": -7.03,
      "ret2y": -16.38,
      "ret3y": -5.55
    },
    {
      "code": "519606",
      "name": "国泰金鑫股票A",
      "type": "股票型",
      "nav": 1.3536,
      "ret1w": 0.45,
      "ret1m": -2.07,
      "ret3m": 12.55,
      "ret6m": -18.67,
      "ret1y": -49.95,
      "ret2y": -56.98,
      "ret3y": -29.33
    },
    {
      "code": "519193",
      "name": "万家消费成长A",
      "type": "股票型",
      "nav": 1.9243,
      "ret1w": -0.46,
      "ret1m": 2.18,
      "ret3m": -0.6,
      "ret6m": -0.9,
      "ret1y": 5.74,
      "ret2y": -1.4,
      "ret3y": -1.05
    },
    {
      "code": "501219",
      "name": "华夏智胜先锋股票(LOF)A",
      "type": "股票型",
      "nav": 1.3973,
      "ret1w": -1.13,
      "ret1m": -3.06,
      "ret3m": -1.17,
      "ret6m": -16.18,
      "ret1y": -19.04,
      "ret2y": -10.39,
      "ret3y": 15.44
    },
    {
      "code": "501201",
      "name": "红土创新科技创新股票(LOF)A",
      "type": "股票型",
      "nav": 1.4186,
      "ret1w": -0.56,
      "ret1m": -8.51,
      "ret3m": 0.06,
      "ret6m": -40.19,
      "ret1y": -52.23,
      "ret2y": -7.79,
      "ret3y": 40.83
    },
    {
      "code": "450009",
      "name": "国富中小盘股票A",
      "type": "股票型",
      "nav": 2.6117,
      "ret1w": -0.44,
      "ret1m": 0.85,
      "ret3m": 0.81,
      "ret6m": 0.8,
      "ret1y": 1.77,
      "ret2y": -0.56,
      "ret3y": 4.82
    },
    {
      "code": "399011",
      "name": "中海医疗保健主题股票A",
      "type": "股票型",
      "nav": 0.907,
      "ret1w": -1.41,
      "ret1m": -0.11,
      "ret3m": -4.12,
      "ret6m": -8.84,
      "ret1y": 7.08,
      "ret2y": -12.2,
      "ret3y": -17.62
    },
    {
      "code": "376510",
      "name": "摩根大盘蓝筹股票A",
      "type": "股票型",
      "nav": 2.4831,
      "ret1w": -0.51,
      "ret1m": 2.65,
      "ret3m": 2.83,
      "ret6m": 5.87,
      "ret1y": 8.55,
      "ret2y": 5.2,
      "ret3y": 13.76
    },
    {
      "code": "360001",
      "name": "光大量化股票A",
      "type": "股票型",
      "nav": 1.1776,
      "ret1w": -0.81,
      "ret1m": -2.06,
      "ret3m": -1.78,
      "ret6m": -11.39,
      "ret1y": -6.84,
      "ret2y": -0.12,
      "ret3y": 29.35
    },
    {
      "code": "970185",
      "name": "招商资管核心优势混合C",
      "type": "混合型",
      "nav": 0.9737,
      "ret1w": -0.17,
      "ret1m": -3.02,
      "ret3m": 0.53,
      "ret6m": -22.76,
      "ret1y": -28.38,
      "ret2y": -16.72,
      "ret3y": 4.21
    },
    {
      "code": "970184",
      "name": "招商资管核心优势混合A",
      "type": "混合型",
      "nav": 1.0369,
      "ret1w": -0.17,
      "ret1m": -3.01,
      "ret3m": 0.56,
      "ret6m": -22.68,
      "ret1y": -28.24,
      "ret2y": -16.39,
      "ret3y": 5.03
    },
    {
      "code": "970121",
      "name": "兴证资管金麒麟恒睿致远一年持有期混合C",
      "type": "混合型",
      "nav": 1.0262,
      "ret1w": -0.08,
      "ret1m": -0.01,
      "ret3m": -2.01,
      "ret6m": -5.51,
      "ret1y": -7.48,
      "ret2y": -4.9,
      "ret3y": -0.12
    },
    {
      "code": "970119",
      "name": "兴证资管金麒麟恒睿致远一年持有期混合A",
      "type": "混合型",
      "nav": 1.0024,
      "ret1w": -0.08,
      "ret1m": 0.0,
      "ret3m": -1.97,
      "ret6m": -5.36,
      "ret1y": -7.21,
      "ret2y": -4.33,
      "ret3y": 1.09
    },
    {
      "code": "970069",
      "name": "兴证资管金麒麟消费升级混合C",
      "type": "混合型",
      "nav": 0.7053,
      "ret1w": -0.75,
      "ret1m": 2.2,
      "ret3m": -1.29,
      "ret6m": -1.67,
      "ret1y": -3.53,
      "ret2y": -11.8,
      "ret3y": 0.34
    },
    {
      "code": "970067",
      "name": "兴证资管金麒麟消费升级混合A",
      "type": "混合型",
      "nav": 0.7241,
      "ret1w": -0.74,
      "ret1m": 2.22,
      "ret3m": -1.24,
      "ret6m": -1.55,
      "ret1y": -3.29,
      "ret2y": -11.36,
      "ret3y": 1.34
    },
    {
      "code": "959991",
      "name": "兴证资管金麒麟领先优势一年持有期混合A",
      "type": "混合型",
      "nav": 1.9472,
      "ret1w": -1.0,
      "ret1m": -7.09,
      "ret3m": -0.25,
      "ret6m": -32.42,
      "ret1y": -39.02,
      "ret2y": -4.66,
      "ret3y": 69.76
    },
    {
      "code": "952099",
      "name": "国泰海通君得鑫两年持有混合C",
      "type": "混合型",
      "nav": 2.2404,
      "ret1w": -1.06,
      "ret1m": -1.2,
      "ret3m": -5.41,
      "ret6m": -9.57,
      "ret1y": -10.02,
      "ret2y": 4.24,
      "ret3y": 43.93
    },
    {
      "code": "952035",
      "name": "国泰海通君得诚混合",
      "type": "混合型",
      "nav": 0.676,
      "ret1w": -1.94,
      "ret1m": -2.14,
      "ret3m": -6.62,
      "ret6m": -7.3,
      "ret1y": -17.35,
      "ret2y": -16.58,
      "ret3y": -5.57
    },
    {
      "code": "952004",
      "name": "国泰海通君得明混合A",
      "type": "混合型",
      "nav": 3.7876,
      "ret1w": -1.22,
      "ret1m": -2.23,
      "ret3m": -5.3,
      "ret6m": -6.74,
      "ret1y": -11.85,
      "ret2y": 21.96,
      "ret3y": 82.89
    },
    {
      "code": "881007",
      "name": "招商资管智远成长混合C",
      "type": "混合型",
      "nav": 0.4513,
      "ret1w": 0.07,
      "ret1m": -1.14,
      "ret3m": -0.68,
      "ret6m": -11.35,
      "ret1y": -18.3,
      "ret2y": -1.72,
      "ret3y": 21.22
    },
    {
      "code": "880007",
      "name": "招商资管智远成长混合A",
      "type": "混合型",
      "nav": 0.4605,
      "ret1w": 0.07,
      "ret1m": -1.12,
      "ret3m": -0.65,
      "ret6m": -11.25,
      "ret1y": -18.12,
      "ret2y": -1.31,
      "ret3y": 22.21
    },
    {
      "code": "770001",
      "name": "德邦优化A",
      "type": "混合型",
      "nav": 1.2596,
      "ret1w": -0.06,
      "ret1m": -0.22,
      "ret3m": 0.14,
      "ret6m": -2.17,
      "ret1y": -1.27,
      "ret2y": -2.25,
      "ret3y": -0.28
    },
    {
      "code": "762001",
      "name": "国金国鑫发起A",
      "type": "混合型",
      "nav": 1.0702,
      "ret1w": -0.02,
      "ret1m": 2.25,
      "ret3m": -0.11,
      "ret6m": -4.31,
      "ret1y": 0.45,
      "ret2y": -8.18,
      "ret3y": 1.9
    },
    {
      "code": "750005",
      "name": "安信平稳增长混合发起A",
      "type": "混合型",
      "nav": 1.1529,
      "ret1w": -1.2,
      "ret1m": -1.22,
      "ret3m": -1.49,
      "ret6m": -16.94,
      "ret1y": -26.99,
      "ret2y": -23.59,
      "ret3y": -19.16
    },
    {
      "code": "750001",
      "name": "安信灵活配置混合A",
      "type": "混合型",
      "nav": 2.6781,
      "ret1w": -0.87,
      "ret1m": -4.67,
      "ret3m": -0.61,
      "ret6m": -12.0,
      "ret1y": -12.2,
      "ret2y": -4.25,
      "ret3y": 22.91
    },
    {
      "code": "740001",
      "name": "长安宏观策略混合A",
      "type": "混合型",
      "nav": 2.182,
      "ret1w": -0.46,
      "ret1m": -6.63,
      "ret3m": 3.27,
      "ret6m": -34.57,
      "ret1y": -48.42,
      "ret2y": -10.76,
      "ret3y": 76.11
    },
    {
      "code": "730002",
      "name": "方正富邦红利精选混合A",
      "type": "混合型",
      "nav": 1.587,
      "ret1w": -0.28,
      "ret1m": 0.5,
      "ret3m": 1.13,
      "ret6m": 4.66,
      "ret1y": 8.57,
      "ret2y": 7.55,
      "ret3y": 6.03
    },
    {
      "code": "730001",
      "name": "方正富邦创新动力混合A",
      "type": "混合型",
      "nav": 0.5031,
      "ret1w": -0.14,
      "ret1m": -5.36,
      "ret3m": -12.5,
      "ret6m": -19.43,
      "ret1y": -35.29,
      "ret2y": -10.03,
      "ret3y": -16.07
    },
    {
      "code": "720001",
      "name": "财通价值动量混合A",
      "type": "混合型",
      "nav": 8.578,
      "ret1w": -1.72,
      "ret1m": -10.69,
      "ret3m": -0.45,
      "ret6m": -41.07,
      "ret1y": -46.27,
      "ret2y": 3.76,
      "ret3y": 103.08
    },
    {
      "code": "970205",
      "name": "兴证资管金麒麟兴享增利六个月持有期债券C",
      "type": "债券型",
      "nav": 1.0426,
      "ret1w": -0.11,
      "ret1m": -0.36,
      "ret3m": -0.83,
      "ret6m": -2.35,
      "ret1y": -3.43,
      "ret2y": -1.3,
      "ret3y": 1.1
    },
    {
      "code": "970204",
      "name": "兴证资管金麒麟兴享增利六个月持有期债券A",
      "type": "债券型",
      "nav": 1.0904,
      "ret1w": -0.1,
      "ret1m": -0.36,
      "ret3m": -0.81,
      "ret6m": -2.33,
      "ret1y": -3.34,
      "ret2y": -1.1,
      "ret3y": 1.72
    },
    {
      "code": "970182",
      "name": "招商资管招朝鑫中短债债券C",
      "type": "债券型",
      "nav": 1.0683,
      "ret1w": 0.02,
      "ret1m": 0.07,
      "ret3m": 0.04,
      "ret6m": 0.32,
      "ret1y": 0.6,
      "ret2y": 1.56,
      "ret3y": 2.56
    },
    {
      "code": "970170",
      "name": "兴证资管金麒麟悦享添利30天滚动持有债券C",
      "type": "债券型",
      "nav": 1.1027,
      "ret1w": 0.01,
      "ret1m": 0.06,
      "ret3m": -0.01,
      "ret6m": 0.32,
      "ret1y": 0.61,
      "ret2y": 1.53,
      "ret3y": 3.64
    },
    {
      "code": "970168",
      "name": "兴证资管金麒麟悦享添利30天滚动持有债券A",
      "type": "债券型",
      "nav": 1.1127,
      "ret1w": 0.01,
      "ret1m": 0.06,
      "ret3m": 0.01,
      "ret6m": 0.37,
      "ret1y": 0.72,
      "ret2y": 1.74,
      "ret3y": 4.07
    },
    {
      "code": "970166",
      "name": "招商资管增益添彩一个月持有期中短债债券C",
      "type": "债券型",
      "nav": 1.0797,
      "ret1w": 0.02,
      "ret1m": 0.08,
      "ret3m": 0.1,
      "ret6m": 0.33,
      "ret1y": 0.64,
      "ret2y": 1.53,
      "ret3y": 2.42
    },
    {
      "code": "970165",
      "name": "招商资管增益添彩一个月持有期中短债债券A",
      "type": "债券型",
      "nav": 1.0951,
      "ret1w": 0.03,
      "ret1m": 0.09,
      "ret3m": 0.13,
      "ret6m": 0.4,
      "ret1y": 0.79,
      "ret2y": 1.85,
      "ret3y": 3.08
    },
    {
      "code": "952320",
      "name": "国泰海通君得盈债券C",
      "type": "债券型",
      "nav": 0.9994,
      "ret1w": -0.25,
      "ret1m": -0.83,
      "ret3m": -0.95,
      "ret6m": -6.38,
      "ret1y": -7.78,
      "ret2y": -1.43,
      "ret3y": 3.27
    },
    {
      "code": "952024",
      "name": "国泰海通君得盛债券A",
      "type": "债券型",
      "nav": 1.1475,
      "ret1w": -0.25,
      "ret1m": -1.1,
      "ret3m": -1.16,
      "ret6m": -6.25,
      "ret1y": -7.98,
      "ret2y": -4.02,
      "ret3y": -2.07
    },
    {
      "code": "952020",
      "name": "国泰海通君得盈债券A",
      "type": "债券型",
      "nav": 1.0068,
      "ret1w": -0.25,
      "ret1m": -0.82,
      "ret3m": -0.92,
      "ret6m": -6.28,
      "ret1y": -7.59,
      "ret2y": -1.04,
      "ret3y": 4.1
    },
    {
      "code": "952001",
      "name": "国泰海通君得利短债A",
      "type": "债券型",
      "nav": 1.0446,
      "ret1w": 0.02,
      "ret1m": 0.08,
      "ret3m": -0.11,
      "ret6m": 0.21,
      "ret1y": 0.56,
      "ret2y": 1.58,
      "ret3y": 3.25
    },
    {
      "code": "890011",
      "name": "长江聚利债券型A",
      "type": "债券型",
      "nav": 1.0953,
      "ret1w": 0.08,
      "ret1m": -0.84,
      "ret3m": -0.21,
      "ret6m": -6.53,
      "ret1y": -9.13,
      "ret2y": -7.16,
      "ret3y": -1.04
    },
    {
      "code": "890005",
      "name": "长江尊利债券A",
      "type": "债券型",
      "nav": 1.2007,
      "ret1w": 0.02,
      "ret1m": 0.17,
      "ret3m": -0.4,
      "ret6m": -1.17,
      "ret1y": -1.81,
      "ret2y": 0.78,
      "ret3y": 9.03
    },
    {
      "code": "881013",
      "name": "招商资管智远增利债券C",
      "type": "债券型",
      "nav": 1.1179,
      "ret1w": -0.05,
      "ret1m": -0.29,
      "ret3m": -0.23,
      "ret6m": -1.77,
      "ret1y": -2.61,
      "ret2y": 0.58,
      "ret3y": 6.4
    },
    {
      "code": "881012",
      "name": "招商资管智远增利债券A",
      "type": "债券型",
      "nav": 1.1893,
      "ret1w": -0.05,
      "ret1m": -0.29,
      "ret3m": -0.19,
      "ret6m": -1.67,
      "ret1y": -2.42,
      "ret2y": 0.98,
      "ret3y": 7.29
    },
    {
      "code": "539002",
      "name": "建信新兴市场混合(QDII)A",
      "type": "QDII",
      "nav": 1.705,
      "ret1w": -0.06,
      "ret1m": -6.32,
      "ret3m": -2.35,
      "ret6m": -30.97,
      "ret1y": -31.91,
      "ret2y": 16.7,
      "ret3y": 66.99
    },
    {
      "code": "519696",
      "name": "交银环球精选混合(QDII)A",
      "type": "QDII",
      "nav": 2.8072,
      "ret1w": 0.38,
      "ret1m": -1.73,
      "ret3m": -1.42,
      "ret6m": -6.09,
      "ret1y": -3.37,
      "ret2y": -0.57,
      "ret3y": 19.36
    },
    {
      "code": "519601",
      "name": "海富通中国海外混合",
      "type": "QDII",
      "nav": 1.5863,
      "ret1w": 0.02,
      "ret1m": -1.04,
      "ret3m": -4.26,
      "ret6m": -15.17,
      "ret1y": -21.58,
      "ret2y": -11.65,
      "ret3y": 14.58
    },
    {
      "code": "501312",
      "name": "华宝海外科技股票(QDII-LOF)A",
      "type": "QDII",
      "nav": 2.0488,
      "ret1w": 0.76,
      "ret1m": -3.33,
      "ret3m": -3.67,
      "ret6m": -14.99,
      "ret1y": -11.41,
      "ret2y": -1.25,
      "ret3y": 17.9
    },
    {
      "code": "501300",
      "name": "海富通全球收益债券人民币",
      "type": "QDII",
      "nav": 0.9221,
      "ret1w": -0.13,
      "ret1m": 0.22,
      "ret3m": -0.56,
      "ret6m": -1.38,
      "ret1y": -1.96,
      "ret2y": -5.41,
      "ret3y": -3.77
    },
    {
      "code": "501226",
      "name": "长城全球新能源车股票发起式(QDII)A",
      "type": "QDII",
      "nav": 2.0933,
      "ret1w": 0.44,
      "ret1m": -3.98,
      "ret3m": -5.53,
      "ret6m": -22.91,
      "ret1y": -24.44,
      "ret2y": 5.96,
      "ret3y": 39.07
    },
    {
      "code": "486002",
      "name": "工银全球精选股票(QDII)",
      "type": "QDII",
      "nav": 4.238,
      "ret1w": 0.59,
      "ret1m": -0.89,
      "ret3m": -1.67,
      "ret6m": -8.35,
      "ret1y": -7.1,
      "ret2y": -4.93,
      "ret3y": 4.23
    },
    {
      "code": "460010",
      "name": "华泰柏瑞亚洲领导企业混合",
      "type": "QDII",
      "nav": 0.762,
      "ret1w": 1.6,
      "ret1m": 0.66,
      "ret3m": 0.66,
      "ret6m": -21.04,
      "ret1y": -11.91,
      "ret2y": -32.09,
      "ret3y": -18.5
    },
    {
      "code": "457001",
      "name": "国富亚洲机会股票(QDII)A",
      "type": "QDII",
      "nav": 2.1378,
      "ret1w": 0.91,
      "ret1m": -3.86,
      "ret3m": -1.55,
      "ret6m": -26.79,
      "ret1y": -28.14,
      "ret2y": 20.85,
      "ret3y": 80.16
    },
    {
      "code": "378546",
      "name": "摩根全球天然资源混合(QDII)A",
      "type": "QDII",
      "nav": 1.439,
      "ret1w": 0.03,
      "ret1m": 1.04,
      "ret3m": -2.44,
      "ret6m": -12.62,
      "ret1y": -2.67,
      "ret2y": 11.28,
      "ret3y": 41.51
    },
    {
      "code": "378006",
      "name": "摩根全球新兴市场混合(QDII)A",
      "type": "QDII",
      "nav": 1.4948,
      "ret1w": 0.44,
      "ret1m": -2.35,
      "ret3m": -2.04,
      "ret6m": -15.85,
      "ret1y": -9.36,
      "ret2y": 4.18,
      "ret3y": 32.93
    },
    {
      "code": "377016",
      "name": "摩根亚太优势混合(QDII)A",
      "type": "QDII",
      "nav": 1.1427,
      "ret1w": 0.71,
      "ret1m": -1.06,
      "ret3m": -0.44,
      "ret6m": -14.98,
      "ret1y": -12.57,
      "ret2y": -2.48,
      "ret3y": 16.42
    },
    {
      "code": "320017",
      "name": "诺安全球收益不动产(QDII)A",
      "type": "QDII",
      "nav": 1.285,
      "ret1w": -0.39,
      "ret1m": 0.78,
      "ret3m": -0.31,
      "ret6m": -0.54,
      "ret1y": -1.38,
      "ret2y": 5.67,
      "ret3y": -8.27
    },
    {
      "code": "320013",
      "name": "诺安全球黄金(QDII-FOF)A",
      "type": "QDII",
      "nav": 1.795,
      "ret1w": -0.06,
      "ret1m": 4.12,
      "ret3m": -6.99,
      "ret6m": -14.28,
      "ret1y": -14.16,
      "ret2y": -14.89,
      "ret3y": 26.52
    },
    {
      "code": "270023",
      "name": "广发全球精选股票(QDII)人民币A",
      "type": "QDII",
      "nav": 5.0327,
      "ret1w": 0.82,
      "ret1m": -2.58,
      "ret3m": -2.66,
      "ret6m": -21.19,
      "ret1y": -23.09,
      "ret2y": 5.74,
      "ret3y": 25.46
    },
    {
      "code": "952303",
      "name": "国泰海通中债1-3年政金债C",
      "type": "指数型",
      "nav": 1.0144,
      "ret1w": 0.03,
      "ret1m": 0.08,
      "ret3m": -0.06,
      "ret6m": 0.61,
      "ret1y": 1.1,
      "ret2y": 2.63,
      "ret3y": 3.5
    },
    {
      "code": "952003",
      "name": "国泰海通中债1-3年政金债A",
      "type": "指数型",
      "nav": 1.0021,
      "ret1w": 0.03,
      "ret1m": 0.08,
      "ret3m": -0.06,
      "ret6m": 0.64,
      "ret1y": 1.11,
      "ret2y": 2.7,
      "ret3y": 3.66
    },
    {
      "code": "740101",
      "name": "长安沪深300非周期A",
      "type": "指数型",
      "nav": 1.195,
      "ret1w": -0.5,
      "ret1m": -2.61,
      "ret3m": -1.73,
      "ret6m": -15.13,
      "ret1y": -22.35,
      "ret2y": -15.85,
      "ret3y": -2.29
    },
    {
      "code": "700002",
      "name": "平安深证300指数增强",
      "type": "指数型",
      "nav": 2.191,
      "ret1w": -0.86,
      "ret1m": -3.86,
      "ret3m": -3.52,
      "ret6m": -22.3,
      "ret1y": -27.14,
      "ret2y": -18.22,
      "ret3y": 2.77
    },
    {
      "code": "690008",
      "name": "民生中证内地资源主题指数A",
      "type": "指数型",
      "nav": 1.3889,
      "ret1w": -0.17,
      "ret1m": 0.03,
      "ret3m": -5.16,
      "ret6m": -19.22,
      "ret1y": -16.12,
      "ret2y": -8.47,
      "ret3y": 29.32
    },
    {
      "code": "673101",
      "name": "西部利得沪深300指数增强C",
      "type": "指数型",
      "nav": 1.8245,
      "ret1w": -0.33,
      "ret1m": -1.82,
      "ret3m": -1.26,
      "ret6m": -14.77,
      "ret1y": -16.01,
      "ret2y": -7.07,
      "ret3y": 6.21
    },
    {
      "code": "673100",
      "name": "西部利得沪深300指数增强A",
      "type": "指数型",
      "nav": 1.8787,
      "ret1w": -0.33,
      "ret1m": -1.82,
      "ret3m": -1.23,
      "ret6m": -14.68,
      "ret1y": -15.85,
      "ret2y": -6.7,
      "ret3y": 7.06
    },
    {
      "code": "660011",
      "name": "农银中证500指数A",
      "type": "指数型",
      "nav": 1.6878,
      "ret1w": -0.6,
      "ret1m": -1.37,
      "ret3m": -1.48,
      "ret6m": -15.8,
      "ret1y": -19.63,
      "ret2y": -7.92,
      "ret3y": 10.13
    },
    {
      "code": "660008",
      "name": "农银沪深300指数A",
      "type": "指数型",
      "nav": 1.5759,
      "ret1w": -0.42,
      "ret1m": -1.86,
      "ret3m": -1.41,
      "ret6m": -11.74,
      "ret1y": -15.24,
      "ret2y": -11.14,
      "ret3y": 3.57
    },
    {
      "code": "590007",
      "name": "中邮中证500指数增强A",
      "type": "指数型",
      "nav": 1.4388,
      "ret1w": -0.49,
      "ret1m": -0.48,
      "ret3m": -1.9,
      "ret6m": -9.49,
      "ret1y": -10.19,
      "ret2y": -1.84,
      "ret3y": 19.86
    },
    {
      "code": "585001",
      "name": "东吴中证新兴指数",
      "type": "指数型",
      "nav": 1.4675,
      "ret1w": -0.68,
      "ret1m": -5.05,
      "ret3m": -2.56,
      "ret6m": -24.59,
      "ret1y": -32.66,
      "ret2y": -19.12,
      "ret3y": 6.05
    },
    {
      "code": "540012",
      "name": "汇丰晋信恒生龙头指数A",
      "type": "指数型",
      "nav": 1.9829,
      "ret1w": -0.55,
      "ret1m": -1.39,
      "ret3m": -1.92,
      "ret6m": -8.02,
      "ret1y": -5.28,
      "ret2y": -9.75,
      "ret3y": 4.7
    },
    {
      "code": "539003",
      "name": "建信富时100指数(QDII)A人民币",
      "type": "指数型",
      "nav": 1.4809,
      "ret1w": -0.15,
      "ret1m": 1.11,
      "ret3m": -0.64,
      "ret6m": -3.0,
      "ret1y": 1.67,
      "ret2y": 6.29,
      "ret3y": 27.04
    },
    {
      "code": "539001",
      "name": "建信纳斯达克100指数(QDII)A人民币",
      "type": "指数型",
      "nav": 3.1179,
      "ret1w": 0.77,
      "ret1m": -2.84,
      "ret3m": -1.0,
      "ret6m": -9.61,
      "ret1y": -9.67,
      "ret2y": -1.37,
      "ret3y": 12.78
    },
    {
      "code": "530018",
      "name": "建信深证100指数增强",
      "type": "指数型",
      "nav": 2.1368,
      "ret1w": -0.98,
      "ret1m": -3.96,
      "ret3m": -3.83,
      "ret6m": -22.36,
      "ret1y": -29.58,
      "ret2y": -19.87,
      "ret3y": 0.9
    },
    {
      "code": "970195",
      "name": "兴证资管金麒麟3个月(FOF)C",
      "type": "XZZGJQL3GYFOFC",
      "nav": 0.9355,
      "ret1w": -0.5,
      "ret1m": -3.16,
      "ret3m": -3.71,
      "ret6m": -20.85,
      "ret1y": -26.5,
      "ret2y": -15.13,
      "ret3y": 5.57
    },
    {
      "code": "970194",
      "name": "兴证资管金麒麟3个月(FOF)A",
      "type": "XZZGJQL3GYFOFA",
      "nav": 0.939,
      "ret1w": -0.5,
      "ret1m": -3.16,
      "ret3m": -3.68,
      "ret6m": -20.7,
      "ret1y": -26.29,
      "ret2y": -15.03,
      "ret3y": 5.27
    },
    {
      "code": "952313",
      "name": "国泰海通君得益三个月持有混合(FOF)C",
      "type": "GTHTJDYSGYCYHHFOFC",
      "nav": 1.2088,
      "ret1w": 0.99,
      "ret1m": -0.49,
      "ret3m": -1.49,
      "ret6m": -13.27,
      "ret1y": -18.82,
      "ret2y": -12.64,
      "ret3y": 5.45
    },
    {
      "code": "952013",
      "name": "国泰海通君得益三个月持有混合(FOF)A",
      "type": "GTHTJDYSGYCYHHFOFA",
      "nav": 1.2378,
      "ret1w": 1.0,
      "ret1m": -0.49,
      "ret3m": -1.46,
      "ret6m": -13.18,
      "ret1y": -18.66,
      "ret2y": -12.28,
      "ret3y": 6.31
    },
    {
      "code": "890008",
      "name": "长江智选3个月持有混合(FOF)A",
      "type": "CJZX3GYCYHHFOFA",
      "nav": 1.7305,
      "ret1w": 2.88,
      "ret1m": -0.21,
      "ret3m": 3.16,
      "ret6m": -14.06,
      "ret1y": -22.84,
      "ret2y": -8.83,
      "ret3y": 19.09
    },
    {
      "code": "881011",
      "name": "招商资管睿丰三个月持有期债券C",
      "type": "ZSZGRFSGYCYQZQC",
      "nav": 1.1539,
      "ret1w": -0.03,
      "ret1m": 0.08,
      "ret3m": -0.63,
      "ret6m": -0.81,
      "ret1y": -1.19,
      "ret2y": 0.74,
      "ret3y": 4.13
    },
    {
      "code": "881010",
      "name": "招商资管睿丰三个月持有期债券A",
      "type": "ZSZGRFSGYCYQZQA",
      "nav": 1.1746,
      "ret1w": -0.03,
      "ret1m": 0.09,
      "ret3m": -0.6,
      "ret6m": -0.73,
      "ret1y": -1.04,
      "ret2y": 1.06,
      "ret3y": 4.78
    },
    {
      "code": "880002",
      "name": "招商资管招朝鑫中短债债券A",
      "type": "ZSZGZCXZDZZQA",
      "nav": 1.0893,
      "ret1w": 0.02,
      "ret1m": 0.09,
      "ret3m": 0.06,
      "ret6m": 0.41,
      "ret1y": 0.77,
      "ret2y": 1.87,
      "ret3y": 3.16
    },
    {
      "code": "750003",
      "name": "安信目标收益债券C",
      "type": "AXMBSYZQC",
      "nav": 1.4113,
      "ret1w": 0.01,
      "ret1m": 0.1,
      "ret3m": -0.12,
      "ret6m": 0.11,
      "ret1y": 0.13,
      "ret2y": 0.58,
      "ret3y": 3.51
    },
    {
      "code": "750002",
      "name": "安信目标收益债券A",
      "type": "AXMBSYZQA",
      "nav": 1.4651,
      "ret1w": 0.01,
      "ret1m": 0.1,
      "ret3m": -0.09,
      "ret6m": 0.21,
      "ret1y": 0.34,
      "ret2y": 0.98,
      "ret3y": 4.34
    },
    {
      "code": "720003",
      "name": "财通收益增强债券A",
      "type": "CTSYZQZQA",
      "nav": 1.8305,
      "ret1w": -0.4,
      "ret1m": -2.68,
      "ret3m": -2.4,
      "ret6m": -13.16,
      "ret1y": -13.11,
      "ret2y": 5.72,
      "ret3y": 27.29
    },
    {
      "code": "720002",
      "name": "财通可转债债券A",
      "type": "CTKZZZQA",
      "nav": 0.975,
      "ret1w": -0.59,
      "ret1m": -2.51,
      "ret3m": -4.84,
      "ret6m": -21.08,
      "ret1y": -21.84,
      "ret2y": -14.09,
      "ret3y": 2.69
    }
  ],
  "fundHistories": {
    "671030": [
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
      },
      {
        "date": "2026-12-09",
        "nav": 3.9718
      }
    ],
    "580008": [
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
      },
      {
        "date": "2026-12-09",
        "nav": 2.694
      }
    ],
    "540010": [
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
      },
      {
        "date": "2026-12-09",
        "nav": 3.3412
      }
    ],
    "540009": [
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
      },
      {
        "date": "2026-12-09",
        "nav": 0.7936
      }
    ],
    "540008": [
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
      },
      {
        "date": "2026-12-09",
        "nav": 1.7611
      }
    ],
    "540007": [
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
      },
      {
        "date": "2026-12-09",
        "nav": 2.4401
      }
    ],
    "540006": [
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
      },
      {
        "date": "2026-12-09",
        "nav": 5.1796
      }
    ],
    "519975": [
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
      },
      {
        "date": "2026-12-09",
        "nav": 1.611
      }
    ],
    "519965": [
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
      },
      {
        "date": "2026-12-09",
        "nav": 1.1047
      }
    ],
    "519935": [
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
      },
      {
        "date": "2026-12-09",
        "nav": 2.453
      }
    ],
    "519714": [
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
      },
      {
        "date": "2026-12-09",
        "nav": 1.208
      }
    ],
    "519673": [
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
      },
      {
        "date": "2026-12-09",
        "nav": 2.077
      }
    ],
    "519606": [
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
      },
      {
        "date": "2026-12-09",
        "nav": 1.3536
      }
    ],
    "519193": [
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
      },
      {
        "date": "2026-12-09",
        "nav": 1.9243
      }
    ],
    "501219": [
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
      },
      {
        "date": "2026-12-09",
        "nav": 1.3973
      }
    ],
    "501201": [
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
      },
      {
        "date": "2026-12-09",
        "nav": 1.4186
      }
    ],
    "450009": [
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
      },
      {
        "date": "2026-12-09",
        "nav": 2.6117
      }
    ],
    "399011": [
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
      },
      {
        "date": "2026-12-09",
        "nav": 0.907
      }
    ],
    "376510": [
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
      },
      {
        "date": "2026-12-09",
        "nav": 2.4831
      }
    ],
    "360001": [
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
      },
      {
        "date": "2026-12-09",
        "nav": 1.1776
      }
    ],
    "970185": [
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
      },
      {
        "date": "2026-12-09",
        "nav": 0.9737
      }
    ],
    "970184": [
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
      },
      {
        "date": "2026-12-09",
        "nav": 1.0369
      }
    ],
    "970121": [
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
      },
      {
        "date": "2026-12-09",
        "nav": 1.0262
      }
    ],
    "970119": [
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
      },
      {
        "date": "2026-12-09",
        "nav": 1.0024
      }
    ],
    "970069": [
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
      },
      {
        "date": "2026-12-09",
        "nav": 0.7053
      }
    ],
    "970067": [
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
      },
      {
        "date": "2026-12-09",
        "nav": 0.7241
      }
    ],
    "959991": [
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
      },
      {
        "date": "2026-12-09",
        "nav": 1.9472
      }
    ],
    "952099": [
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
      },
      {
        "date": "2026-12-09",
        "nav": 2.2404
      }
    ],
    "952035": [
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
      },
      {
        "date": "2026-12-09",
        "nav": 0.676
      }
    ],
    "952004": [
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
      },
      {
        "date": "2026-12-09",
        "nav": 3.7876
      }
    ],
    "881007": [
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
      },
      {
        "date": "2026-12-09",
        "nav": 0.4513
      }
    ],
    "880007": [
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
      },
      {
        "date": "2026-12-09",
        "nav": 0.4605
      }
    ],
    "770001": [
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
      },
      {
        "date": "2026-12-09",
        "nav": 1.2596
      }
    ],
    "762001": [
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
      },
      {
        "date": "2026-12-09",
        "nav": 1.0702
      }
    ],
    "750005": [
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
      },
      {
        "date": "2026-12-09",
        "nav": 1.1529
      }
    ],
    "750001": [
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
      },
      {
        "date": "2026-12-09",
        "nav": 2.6781
      }
    ],
    "740001": [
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
      },
      {
        "date": "2026-12-09",
        "nav": 2.182
      }
    ],
    "730002": [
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
      },
      {
        "date": "2026-12-09",
        "nav": 1.587
      }
    ],
    "730001": [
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
      },
      {
        "date": "2026-12-09",
        "nav": 0.5031
      }
    ],
    "720001": [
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
      },
      {
        "date": "2026-12-09",
        "nav": 8.578
      }
    ]
  },
  "fundPremium": [
    {
      "code": "671030",
      "name": "西部利得事件驱动股票A",
      "type": "股票型",
      "discount": 0.07,
      "nav": 3.9718,
      "price": 3.9718,
      "signal": "正常"
    },
    {
      "code": "580008",
      "name": "东吴新产业精选股票A",
      "type": "股票型",
      "discount": 0.37,
      "nav": 2.694,
      "price": 2.694,
      "signal": "正常"
    },
    {
      "code": "540010",
      "name": "汇丰晋信科技先锋股票",
      "type": "股票型",
      "discount": 0.52,
      "nav": 3.3412,
      "price": 3.3412,
      "signal": "正常"
    },
    {
      "code": "540009",
      "name": "汇丰晋信消费红利股票",
      "type": "股票型",
      "discount": -0.17,
      "nav": 0.7936,
      "price": 0.7936,
      "signal": "正常"
    },
    {
      "code": "540008",
      "name": "汇丰晋信低碳先锋股票A",
      "type": "股票型",
      "discount": 0.14,
      "nav": 1.7611,
      "price": 1.7611,
      "signal": "正常"
    },
    {
      "code": "540007",
      "name": "汇丰晋信中小盘股票",
      "type": "股票型",
      "discount": -0.02,
      "nav": 2.4401,
      "price": 2.4401,
      "signal": "正常"
    },
    {
      "code": "540006",
      "name": "汇丰晋信大盘股票A",
      "type": "股票型",
      "discount": 0.08,
      "nav": 5.1796,
      "price": 5.1796,
      "signal": "正常"
    },
    {
      "code": "519975",
      "name": "长信量化中小盘股票A",
      "type": "股票型",
      "discount": 0.15,
      "nav": 1.611,
      "price": 1.611,
      "signal": "正常"
    },
    {
      "code": "519965",
      "name": "长信量化多策略股票A",
      "type": "股票型",
      "discount": 0.19,
      "nav": 1.1047,
      "price": 1.1047,
      "signal": "正常"
    },
    {
      "code": "519935",
      "name": "长信创新驱动股票A",
      "type": "股票型",
      "discount": 0.28,
      "nav": 2.453,
      "price": 2.453,
      "signal": "正常"
    },
    {
      "code": "519714",
      "name": "交银消费新驱动股票A",
      "type": "股票型",
      "discount": -0.17,
      "nav": 1.208,
      "price": 1.208,
      "signal": "正常"
    },
    {
      "code": "519673",
      "name": "银河康乐股票A",
      "type": "股票型",
      "discount": 0.03,
      "nav": 2.077,
      "price": 2.077,
      "signal": "正常"
    },
    {
      "code": "519606",
      "name": "国泰金鑫股票A",
      "type": "股票型",
      "discount": 0.1,
      "nav": 1.3536,
      "price": 1.3536,
      "signal": "正常"
    },
    {
      "code": "519193",
      "name": "万家消费成长A",
      "type": "股票型",
      "discount": -0.11,
      "nav": 1.9243,
      "price": 1.9243,
      "signal": "正常"
    },
    {
      "code": "501219",
      "name": "华夏智胜先锋股票(LOF)A",
      "type": "股票型",
      "discount": 0.15,
      "nav": 1.3973,
      "price": 1.3973,
      "signal": "正常"
    },
    {
      "code": "501201",
      "name": "红土创新科技创新股票(LOF)A",
      "type": "股票型",
      "discount": 0.43,
      "nav": 1.4186,
      "price": 1.4186,
      "signal": "正常"
    },
    {
      "code": "450009",
      "name": "国富中小盘股票A",
      "type": "股票型",
      "discount": -0.04,
      "nav": 2.6117,
      "price": 2.6117,
      "signal": "正常"
    },
    {
      "code": "399011",
      "name": "中海医疗保健主题股票A",
      "type": "股票型",
      "discount": 0.01,
      "nav": 0.907,
      "price": 0.907,
      "signal": "正常"
    },
    {
      "code": "376510",
      "name": "摩根大盘蓝筹股票A",
      "type": "股票型",
      "discount": -0.13,
      "nav": 2.4831,
      "price": 2.4831,
      "signal": "正常"
    },
    {
      "code": "360001",
      "name": "光大量化股票A",
      "type": "股票型",
      "discount": 0.1,
      "nav": 1.1776,
      "price": 1.1776,
      "signal": "正常"
    }
  ],
  "fundRiskMetrics": [
    {
      "code": "671030",
      "name": "西部利得事件驱动股票A",
      "type": "股票型",
      "maxDrawdown": 2.13,
      "sharpe": -3.27,
      "calmar": -3.27
    },
    {
      "code": "580008",
      "name": "东吴新产业精选股票A",
      "type": "股票型",
      "maxDrawdown": 11.19,
      "sharpe": -3.65,
      "calmar": -3.65
    },
    {
      "code": "540010",
      "name": "汇丰晋信科技先锋股票",
      "type": "股票型",
      "maxDrawdown": 15.62,
      "sharpe": -2.91,
      "calmar": -2.91
    },
    {
      "code": "540009",
      "name": "汇丰晋信消费红利股票",
      "type": "股票型",
      "maxDrawdown": 5.12,
      "sharpe": 2.28,
      "calmar": 2.28
    },
    {
      "code": "540008",
      "name": "汇丰晋信低碳先锋股票A",
      "type": "股票型",
      "maxDrawdown": 4.19,
      "sharpe": -3.28,
      "calmar": -3.28
    },
    {
      "code": "540007",
      "name": "汇丰晋信中小盘股票",
      "type": "股票型",
      "maxDrawdown": 0.68,
      "sharpe": -2.67,
      "calmar": -2.67
    },
    {
      "code": "540006",
      "name": "汇丰晋信大盘股票A",
      "type": "股票型",
      "maxDrawdown": 2.43,
      "sharpe": -0.57,
      "calmar": -0.57
    },
    {
      "code": "519975",
      "name": "长信量化中小盘股票A",
      "type": "股票型",
      "maxDrawdown": 4.51,
      "sharpe": -2.42,
      "calmar": -2.42
    },
    {
      "code": "519965",
      "name": "长信量化多策略股票A",
      "type": "股票型",
      "maxDrawdown": 5.8,
      "sharpe": -2.22,
      "calmar": -2.22
    },
    {
      "code": "519935",
      "name": "长信创新驱动股票A",
      "type": "股票型",
      "maxDrawdown": 8.31,
      "sharpe": -2.82,
      "calmar": -2.82
    },
    {
      "code": "519714",
      "name": "交银消费新驱动股票A",
      "type": "股票型",
      "maxDrawdown": 5.13,
      "sharpe": 1.97,
      "calmar": 1.97
    },
    {
      "code": "519673",
      "name": "银河康乐股票A",
      "type": "股票型",
      "maxDrawdown": 0.85,
      "sharpe": -1.26,
      "calmar": -1.26
    },
    {
      "code": "519606",
      "name": "国泰金鑫股票A",
      "type": "股票型",
      "maxDrawdown": 3.1,
      "sharpe": -7.07,
      "calmar": -7.07
    },
    {
      "code": "519193",
      "name": "万家消费成长A",
      "type": "股票型",
      "maxDrawdown": 3.27,
      "sharpe": 0.8,
      "calmar": 0.8
    },
    {
      "code": "501219",
      "name": "华夏智胜先锋股票(LOF)A",
      "type": "股票型",
      "maxDrawdown": 4.59,
      "sharpe": -2.36,
      "calmar": -2.36
    },
    {
      "code": "501201",
      "name": "红土创新科技创新股票(LOF)A",
      "type": "股票型",
      "maxDrawdown": 12.77,
      "sharpe": -3.87,
      "calmar": -3.87
    },
    {
      "code": "450009",
      "name": "国富中小盘股票A",
      "type": "股票型",
      "maxDrawdown": 1.27,
      "sharpe": 0.3,
      "calmar": 0.3
    },
    {
      "code": "399011",
      "name": "中海医疗保健主题股票A",
      "type": "股票型",
      "maxDrawdown": 0.17,
      "sharpe": 1.39,
      "calmar": 1.39
    },
    {
      "code": "376510",
      "name": "摩根大盘蓝筹股票A",
      "type": "股票型",
      "maxDrawdown": 3.97,
      "sharpe": 1.12,
      "calmar": 1.12
    },
    {
      "code": "360001",
      "name": "光大量化股票A",
      "type": "股票型",
      "maxDrawdown": 3.09,
      "sharpe": -0.97,
      "calmar": -0.97
    }
  ],
  "news": [
    {
      "title": "12月9日，上海证券交易所（以下简称“上交所”）召开市场专家座谈会，与证券公司、基金公司、保险公司、外资机构及专家学者代表深入交流，就当前资本市场形势充分听取意见建议。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "00:19",
      "impact": "neutral"
    },
    {
      "title": "日前，松江区九亭镇朱龙、兴联城中村改造项目指挥部内，一场简短的房票发放仪式举行。身份核验、宣读房票编号与票面要素、郑重交付——松江区城中村改造项目的首批房票，在这里发到了居民手中。“今天来领房票很高兴，过程很顺利，从交房到拿到房票不到一个月。”居民吴先生说。另一位居民沈先生难掩激动：“终于领到房票了，房票很方便，明年就能住进新房子了。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "08:29",
      "impact": "neutral"
    },
    {
      "title": "12月9日，上海市乡村振兴投资基金发布活动在上海国投路演中心举行。基金目标规模30亿元、首期规模10亿元。基金由上海国投公司旗下中新策源、农银资本共同担任普通合伙人，汇聚上海国投旗下上海科创集团、农银投资、上海国经公司、浦东创投集团、上海农投集团、金山资本等多家国资、金融机构与产业平台联合出资。硅羿科技、牧怡生物、华维可控农业、合庆火龙果、大井生物等5家企业作为签约合作对象，成为基金首批意向投资企业。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "08:25",
      "impact": "neutral"
    },
    {
      "title": "家电以旧换新，是国家推出的促消费政策，消费者回收旧家电、购买符合标准的新家电，可以申领相应补贴，政策原定执行到12月31日，同时实行总额控制、先到先得。然而，临近年底，社交平台上关于家电以旧换新补贴“额度告急”“即将提前截止”的说法，让一些消费者加快了下单的脚步。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "08:13",
      "impact": "neutral"
    },
    {
      "title": "①今日共有1只新股申购，为创业板的优邦科技（301639）。②国新办就中国加入世贸组织25周年有关情况举行新闻发布会。③2026粤港澳大湾区人工智能与机器人产业大会（2026XAIR大会）将于12月10日至12日在前海国际会议中心举行。④第七届中国机器人行业年会暨LeadeRobot机器人行业颁奖典礼将于12月10日至11日在杭州举行。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "08:11",
      "impact": "neutral"
    },
    {
      "title": "新华财经北京12月10日电（记者王婧涵）12月6日，国家航天局发布《重复使用运载火箭标准体系（1.0版）》和首批商业航天公共试验平台目录，为商业火箭重要技术研发的全链条提供标准支撑。2026年，对中国商业航天行业是一个特殊的年份。今年夏天，长征十号乙运载火箭、朱雀三号运载火箭间隔40天先后完成一子级回收。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "08:08",
      "impact": "neutral"
    },
    {
      "title": "新华财经北京12月10日电五大信披媒体摘要如下：中国证券报聚焦重大工程重点领域资金加力稳增长扩投资雅下水电、川藏铁路等重大工程建设有序推进，平陆运河建成试通航，三峡水运新通道主体工程、广州新机场开工建设……重大项目建设不断刷新进度条，离不开资金的有力保障。今年以来，各路资金围绕稳增长、扩投资全面发力，有力支持了“十五五”规划重大工程项目、“六张网”等重点领域投资。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "08:07",
      "impact": "neutral"
    },
    {
      "title": "1、外交部发言人毛宁主持例行记者会。在回答有关人工智能相关问题时，毛宁表示，我们坚决反对美国国会借《国防授权法案》夹带涉华消极内容，将经贸科技问题政治化、工具化、武器化，干扰破坏正常的科技交流合作，不符合任何一方的利益。2、美联储宣布将联邦基金利率目标区间上调25个基点至4.00%-4.25%。美联储预测中值显示，2027年将加息50个基点。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "08:01",
      "impact": "neutral"
    },
    {
      "title": "需求端持续复苏，供给侧持续优化，乳业行业迎新增长空间。五部门发文到2030年乳业全面提质升级乳制品产业（以下简称“乳业”）是事关全民营养健康、保障百姓福祉的基础民生产业，也是促进一二三产业融合发展的重要支柱产业。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "07:53",
      "impact": "neutral"
    },
    {
      "title": "上交所召开市场专家座谈会12月9日，上交所召开市场专家座谈会。展望明年，我国宏观政策持续发力显效，高水平科技自立自强加快推进，低利率环境下权益类投资的吸引力凸显，资本市场保持高质量发展态势具备坚实支撑，对A股市场前景充满信心。会上，大家还围绕完善资本市场稳市机制、壮大中长期投资力量、加强输入性风险防范应对、持续深化资本市场改革、依法强化全链条监管等提出了具体意见建议。",
      "tag": "快讯",
      "source": "东方财富",
      "time": "07:29",
      "impact": "neutral"
    }
  ],
  "sentimentIndex": {
    "score": 48,
    "label": "中性",
    "upDownRatio": "2,704/1,648",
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
