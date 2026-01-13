import React from 'react'
import { Card, Row, Col, Statistic, Progress, Table, Tag } from 'antd'
import {
  ArrowUpOutlined,
  ArrowDownOutlined,
  UserOutlined,
  ShoppingCartOutlined,
  DollarOutlined,
  TeamOutlined,
} from '@ant-design/icons'
import type { ColumnsType } from 'antd/es/table'

const Statistics: React.FC = () => {
  const salesData = [
    { month: '1月', sales: 12000, orders: 150 },
    { month: '2月', sales: 15000, orders: 180 },
    { month: '3月', sales: 18000, orders: 200 },
    { month: '4月', sales: 16000, orders: 190 },
    { month: '5月', sales: 22000, orders: 250 },
    { month: '6月', sales: 25000, orders: 280 },
    { month: '7月', sales: 28000, orders: 300 },
    { month: '8月', sales: 26000, orders: 290 },
    { month: '9月', sales: 30000, orders: 320 },
    { month: '10月', sales: 32000, orders: 350 },
    { month: '11月', sales: 35000, orders: 380 },
    { month: '12月', sales: 40000, orders: 420 },
  ]

  const topProducts = [
    { id: 1, name: '商品A', sales: 5000, revenue: 50000, trend: 'up' },
    { id: 2, name: '商品B', sales: 4500, revenue: 45000, trend: 'up' },
    { id: 3, name: '商品C', sales: 4000, revenue: 40000, trend: 'down' },
    { id: 4, name: '商品D', sales: 3500, revenue: 35000, trend: 'up' },
    { id: 5, name: '商品E', sales: 3000, revenue: 30000, trend: 'down' },
  ]

  const salesColumns: ColumnsType<typeof salesData[0]> = [
    {
      title: '月份',
      dataIndex: 'month',
      key: 'month',
    },
    {
      title: '销售额',
      dataIndex: 'sales',
      key: 'sales',
      render: (value) => `¥${value.toLocaleString()}`,
    },
    {
      title: '订单数',
      dataIndex: 'orders',
      key: 'orders',
    },
  ]

  const productColumns: ColumnsType<typeof topProducts[0]> = [
    {
      title: '排名',
      key: 'rank',
      render: (_: any, __: any, index: number) => index + 1,
    },
    {
      title: '商品名称',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: '销量',
      dataIndex: 'sales',
      key: 'sales',
      render: (value) => value.toLocaleString(),
    },
    {
      title: '营收',
      dataIndex: 'revenue',
      key: 'revenue',
      render: (value) => `¥${value.toLocaleString()}`,
    },
    {
      title: '趋势',
      dataIndex: 'trend',
      key: 'trend',
      render: (trend) => (
        <Tag
          color={trend === 'up' ? 'green' : 'red'}
          icon={trend === 'up' ? <ArrowUpOutlined /> : <ArrowDownOutlined />}
        >
          {trend === 'up' ? '上升' : '下降'}
        </Tag>
      ),
    },
  ]

  const maxSales = Math.max(...salesData.map((item) => item.sales))

  return (
    <div>
      <h2>数据统计</h2>

      <Row gutter={[16, 16]} style={{ marginTop: 16 }}>
        <Col xs={24} sm={12} md={6}>
          <Card>
            <Statistic
              title="总销售额"
              value={892000}
              precision={2}
              valueStyle={{ color: '#3f8600' }}
              prefix={<DollarOutlined />}
              suffix="¥"
            />
            <div style={{ marginTop: 8, fontSize: 12, color: '#52c41a' }}>
              <ArrowUpOutlined /> 较上月增长 12%
            </div>
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card>
            <Statistic
              title="总订单数"
              value={3250}
              valueStyle={{ color: '#1890ff' }}
              prefix={<ShoppingCartOutlined />}
            />
            <div style={{ marginTop: 8, fontSize: 12, color: '#52c41a' }}>
              <ArrowUpOutlined /> 较上月增长 8%
            </div>
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card>
            <Statistic
              title="总用户数"
              value={12580}
              valueStyle={{ color: '#722ed1' }}
              prefix={<UserOutlined />}
            />
            <div style={{ marginTop: 8, fontSize: 12, color: '#52c41a' }}>
              <ArrowUpOutlined /> 较上月增长 15%
            </div>
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card>
            <Statistic
              title="在线用户"
              value={128}
              valueStyle={{ color: '#faad14' }}
              prefix={<TeamOutlined />}
            />
            <div style={{ marginTop: 8, fontSize: 12, color: '#faad14' }}>
              <ArrowDownOutlined /> 较昨日下降 3%
            </div>
          </Card>
        </Col>
      </Row>

      <Row gutter={[16, 16]} style={{ marginTop: 24 }}>
        <Col xs={24} md={16}>
          <Card title="月度销售趋势" bordered={false}>
            <div style={{ marginBottom: 16 }}>
              {salesData.map((item) => (
                <div key={item.month} style={{ marginBottom: 8 }}>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      marginBottom: 4,
                    }}
                  >
                    <span>{item.month}</span>
                    <span>¥{item.sales.toLocaleString()}</span>
                  </div>
                  <Progress
                    percent={(item.sales / maxSales) * 100}
                    showInfo={false}
                    strokeColor="#1890ff"
                  />
                </div>
              ))}
            </div>
          </Card>
        </Col>
        <Col xs={24} md={8}>
          <Card title="销售目标完成度" bordered={false}>
            <div style={{ marginBottom: 16 }}>
              <div style={{ marginBottom: 8 }}>年度目标</div>
              <Progress
                type="circle"
                percent={75}
                strokeColor={{
                  '0%': '#108ee9',
                  '100%': '#87d068',
                }}
              />
            </div>
            <div style={{ marginBottom: 16 }}>
              <div style={{ marginBottom: 8 }}>季度目标</div>
              <Progress
                type="circle"
                percent={85}
                strokeColor={{
                  '0%': '#108ee9',
                  '100%': '#87d068',
                }}
              />
            </div>
            <div>
              <div style={{ marginBottom: 8 }}>月度目标</div>
              <Progress
                type="circle"
                percent={92}
                strokeColor={{
                  '0%': '#108ee9',
                  '100%': '#87d068',
                }}
              />
            </div>
          </Card>
        </Col>
      </Row>

      <Row gutter={[16, 16]} style={{ marginTop: 24 }}>
        <Col xs={24} md={12}>
          <Card title="销售数据明细" bordered={false}>
            <Table
              columns={salesColumns}
              dataSource={salesData}
              pagination={false}
              size="small"
            />
          </Card>
        </Col>
        <Col xs={24} md={12}>
          <Card title="热销商品排行" bordered={false}>
            <Table
              columns={productColumns}
              dataSource={topProducts}
              pagination={false}
              size="small"
            />
          </Card>
        </Col>
      </Row>
    </div>
  )
}

export default Statistics
