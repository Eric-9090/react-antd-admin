import React, { useState, useRef, useEffect } from 'react'
import { Card, Button, Space, Divider, Typography, message, Alert, Input, Avatar, List, Tag } from 'antd'
import { CopyOutlined, CheckOutlined, InfoCircleOutlined, SendOutlined, UserOutlined, RobotOutlined, ClearOutlined } from '@ant-design/icons'

const { Title, Paragraph, Text } = Typography

interface Message {
  id: number
  role: 'user' | 'assistant'
  content: string
  timestamp: string
}

const AntDXDemo: React.FC = () => {
  const [copied, setCopied] = useState(false)
  const [inputValue, setInputValue] = useState('')
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      role: 'assistant',
      content: '你好！我是 AI 助手，很高兴为你服务。有什么我可以帮助你的吗？',
      timestamp: new Date().toLocaleString(),
    },
  ])
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleCopy = () => {
    setCopied(true)
    message.success('已复制到剪贴板')
    setTimeout(() => setCopied(false), 2000)
  }

  const handleSend = () => {
    if (!inputValue.trim()) return

    const userMessage: Message = {
      id: Date.now(),
      role: 'user',
      content: inputValue,
      timestamp: new Date().toLocaleString(),
    }

    setMessages([...messages, userMessage])
    setInputValue('')
    setIsTyping(true)

    setTimeout(() => {
      const assistantMessage: Message = {
        id: Date.now() + 1,
        role: 'assistant',
        content: generateResponse(inputValue),
        timestamp: new Date().toLocaleString(),
      }
      setMessages((prev) => [...prev, assistantMessage])
      setIsTyping(false)
    }, 1000)
  }

  const generateResponse = (input: string): string => {
    const responses = [
      '这是一个很好的问题！让我来帮你解答。',
      '我理解你的需求，这里有一些建议...',
      '根据我的分析，这个方案是可行的。',
      '有趣的想法！我们可以进一步探讨这个话题。',
      '我明白了，让我为你提供更详细的信息。',
    ]
    return responses[Math.floor(Math.random() * responses.length)]
  }

  const handleClear = () => {
    setMessages([
      {
        id: 1,
        role: 'assistant',
        content: '你好！我是 AI 助手，很高兴为你服务。有什么我可以帮助你的吗？',
        timestamp: new Date().toLocaleString(),
      },
    ])
    message.success('对话已清空')
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <div>
      <Title level={2}>Ant Design X - 独立式对话演示</Title>
      <Paragraph>
        Ant Design X 是专为 AI 交互界面设计的组件库，提供现代化的对话体验。
      </Paragraph>

      <Alert
        message="提示"
        description="这是一个独立式对话演示，展示了类似 ChatGPT 的对话界面。你可以输入消息与 AI 助手进行对话。"
        type="info"
        showIcon
        icon={<InfoCircleOutlined />}
        style={{ marginBottom: 16 }}
      />

      <Divider />

      <Card
        title="AI 对话助手"
        extra={
          <Button
            icon={<ClearOutlined />}
            onClick={handleClear}
            danger
          >
            清空对话
          </Button>
        }
        style={{ marginBottom: 16 }}
      >
        <div style={{ height: '500px', display: 'flex', flexDirection: 'column' }}>
          <div
            style={{
              flex: 1,
              overflowY: 'auto',
              padding: '16px',
              background: '#fafafa',
              borderRadius: '8px',
              marginBottom: '16px',
            }}
          >
            <List
              dataSource={messages}
              renderItem={(item) => (
                <div
                  key={item.id}
                  style={{
                    display: 'flex',
                    justifyContent: item.role === 'user' ? 'flex-end' : 'flex-start',
                    marginBottom: '16px',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      maxWidth: '70%',
                      flexDirection: item.role === 'user' ? 'row-reverse' : 'row',
                    }}
                  >
                    <Avatar
                      icon={item.role === 'user' ? <UserOutlined /> : <RobotOutlined />}
                      style={{
                        backgroundColor: item.role === 'user' ? '#1890ff' : '#52c41a',
                        flexShrink: 0,
                        marginLeft: item.role === 'user' ? '8px' : '0',
                        marginRight: item.role === 'user' ? '0' : '8px',
                      }}
                    />
                    <div
                      style={{
                        background: item.role === 'user' ? '#1890ff' : '#fff',
                        color: item.role === 'user' ? '#fff' : '#333',
                        padding: '12px 16px',
                        borderRadius: '8px',
                        boxShadow: '0 1px 2px rgba(0,0,0,0.1)',
                        maxWidth: '100%',
                      }}
                    >
                      <div style={{ fontSize: '12px', color: '#999', marginBottom: '4px' }}>
                        {item.role === 'user' ? '用户' : 'AI 助手'}
                      </div>
                      <div style={{ whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>
                        {item.content}
                      </div>
                      <div style={{ fontSize: '11px', color: '#999', marginTop: '8px', textAlign: 'right' }}>
                        {item.timestamp}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            />
            {isTyping && (
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'flex-start',
                  marginBottom: '16px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'flex-start' }}>
                  <Avatar
                    icon={<RobotOutlined />}
                    style={{
                      backgroundColor: '#52c41a',
                      flexShrink: 0,
                      marginRight: '8px',
                    }}
                  />
                  <div
                    style={{
                      background: '#fff',
                      padding: '12px 16px',
                      borderRadius: '8px',
                      boxShadow: '0 1px 2px rgba(0,0,0,0.1)',
                    }}
                  >
                    <Tag color="processing">AI 正在输入...</Tag>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div style={{ display: 'flex', gap: '8px' }}>
            <Input
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="输入消息，按 Enter 发送..."
              size="large"
              style={{ flex: 1 }}
              disabled={isTyping}
            />
            <Button
              type="primary"
              icon={<SendOutlined />}
              onClick={handleSend}
              size="large"
              disabled={isTyping || !inputValue.trim()}
            >
              发送
            </Button>
          </div>
        </div>
      </Card>

      <Divider />

      <Card title="Ant Design X 特性" style={{ marginBottom: 16 }}>
        <Space direction="vertical" size="middle" style={{ width: '100%' }}>
          <div>
            <Title level={4}>现代化设计</Title>
            <Paragraph>
              Ant Design X 采用了全新的设计语言，提供更加简洁、现代的界面风格。
            </Paragraph>
          </div>

          <div>
            <Title level={4}>更好的性能</Title>
            <Paragraph>
              通过优化渲染机制，提供更流畅的用户体验和更快的响应速度。
            </Paragraph>
          </div>

          <div>
            <Title level={4}>易于使用</Title>
            <Paragraph>
              简化的 API 设计，让开发者能够更快速地构建应用。
            </Paragraph>
          </div>

          <div>
            <Title level={4}>类型安全</Title>
            <Paragraph>
              完整的 TypeScript 支持，提供更好的开发体验和类型检查。
            </Paragraph>
          </div>
        </Space>
      </Card>

      <Card title="安装命令" style={{ marginBottom: 16 }}>
        <Space direction="vertical" style={{ width: '100%' }}>
          <div>
            <Text strong>使用 npm 安装：</Text>
            <div style={{ marginTop: 8, padding: '12px', background: '#f5f5f5', borderRadius: '4px' }}>
              <code>npm install @ant-design/x</code>
              <Button
                type="link"
                icon={copied ? <CheckOutlined /> : <CopyOutlined />}
                onClick={handleCopy}
                style={{ marginLeft: 8 }}
              >
                {copied ? '已复制' : '复制'}
              </Button>
            </div>
          </div>

          <div>
            <Text strong>使用 yarn 安装：</Text>
            <div style={{ marginTop: 8, padding: '12px', background: '#f5f5f5', borderRadius: '4px' }}>
              <code>yarn add @ant-design/x</code>
            </div>
          </div>

          <div>
            <Text strong>使用 pnpm 安装：</Text>
            <div style={{ marginTop: 8, padding: '12px', background: '#f5f5f5', borderRadius: '4px' }}>
              <code>pnpm add @ant-design/x</code>
            </div>
          </div>
        </Space>
      </Card>

      <Card title="使用示例" style={{ marginTop: 16 }}>
        <Paragraph>
          <Text strong>注意：</Text> Ant Design X 的 API 可能会发生变化，请参考官方文档获取最新信息。
        </Paragraph>
        <Paragraph>
          <pre style={{ background: '#f5f5f5', padding: '16px', borderRadius: '4px', overflow: 'auto' }}>
{`// 安装依赖
npm install @ant-design/x

// 在组件中使用
import { App } from '@ant-design/x'

function MyComponent() {
  return (
    <App
      style={{
        width: '100%',
        height: '400px',
        borderRadius: '8px',
      }}
      placeholder="欢迎使用 Ant Design X"
    />
  )
}`}
          </pre>
        </Paragraph>
      </Card>

      <Card title="相关资源" style={{ marginTop: 16 }}>
        <Space direction="vertical" style={{ width: '100%' }}>
          <div>
            <Text strong>官方文档：</Text>
            <div style={{ marginTop: 8 }}>
              <a href="https://ant-design-x.antgroup.com/docs/playground/independent-cn" target="_blank" rel="noopener noreferrer">
                https://ant-design-x.antgroup.com/docs/playground/independent-cn
              </a>
            </div>
          </div>

          <div>
            <Text strong>GitHub 仓库：</Text>
            <div style={{ marginTop: 8 }}>
              <a href="https://github.com/ant-design/x" target="_blank" rel="noopener noreferrer">
                https://github.com/ant-design/x
              </a>
            </div>
          </div>

          <div>
            <Text strong>Ant Design 官网：</Text>
            <div style={{ marginTop: 8 }}>
              <a href="https://ant.design/" target="_blank" rel="noopener noreferrer">
                https://ant.design/
              </a>
            </div>
          </div>
        </Space>
      </Card>
    </div>
  )
}

export default AntDXDemo
