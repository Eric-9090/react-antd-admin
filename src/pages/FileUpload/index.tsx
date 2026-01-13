import React, { useState } from 'react'
import { Card, Upload, Button, message, Table, Progress, Space, Tag, Popconfirm } from 'antd'
import { UploadOutlined, DeleteOutlined, DownloadOutlined, EyeOutlined } from '@ant-design/icons'
import type { UploadProps, UploadFile } from 'antd'

interface FileItem {
  id: number
  name: string
  size: number
  type: string
  status: string
  uploadTime: string
  url: string
}

const FileUpload: React.FC = () => {
  const [fileList, setFileList] = useState<UploadFile[]>([])
  const [uploadedFiles, setUploadedFiles] = useState<FileItem[]>([
    {
      id: 1,
      name: 'document.pdf',
      size: 1024 * 1024 * 2.5,
      type: 'application/pdf',
      status: 'success',
      uploadTime: '2024-01-13 10:00:00',
      url: 'https://example.com/document.pdf',
    },
    {
      id: 2,
      name: 'image.jpg',
      size: 1024 * 512,
      type: 'image/jpeg',
      status: 'success',
      uploadTime: '2024-01-13 10:05:00',
      url: 'https://example.com/image.jpg',
    },
    {
      id: 3,
      name: 'data.xlsx',
      size: 1024 * 128,
      type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      status: 'success',
      uploadTime: '2024-01-13 10:10:00',
      url: 'https://example.com/data.xlsx',
    },
  ])

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 B'
    const k = 1024
    const sizes = ['B', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i]
  }

  const getFileType = (type: string) => {
    if (type.includes('image')) return '图片'
    if (type.includes('pdf')) return 'PDF'
    if (type.includes('word') || type.includes('document')) return 'Word'
    if (type.includes('excel') || type.includes('spreadsheet')) return 'Excel'
    if (type.includes('zip') || type.includes('rar')) return '压缩包'
    return '其他'
  }

  const uploadProps: UploadProps = {
    name: 'file',
    multiple: true,
    action: '/api/upload',
    fileList,
    onChange(info) {
      setFileList(info.fileList)
      if (info.file.status === 'done') {
        message.success(`${info.file.name} 上传成功`)
        const newFile: FileItem = {
          id: Date.now(),
          name: info.file.name,
          size: info.file.size || 0,
          type: info.file.type || 'application/octet-stream',
          status: 'success',
          uploadTime: new Date().toLocaleString(),
          url: info.file.response?.url || '',
        }
        setUploadedFiles([newFile, ...uploadedFiles])
      } else if (info.file.status === 'error') {
        message.error(`${info.file.name} 上传失败`)
      }
    },
    onDrop(e) {
      console.log('Dropped files', e.dataTransfer.files)
    },
  }

  const handleDelete = (id: number) => {
    setUploadedFiles(uploadedFiles.filter((file) => file.id !== id))
    message.success('删除成功')
  }

  const handleDownload = (file: FileItem) => {
    message.success(`开始下载 ${file.name}`)
  }

  const handlePreview = (file: FileItem) => {
    message.info(`预览 ${file.name}`)
  }

  const columns = [
    {
      title: '文件名',
      dataIndex: 'name',
      key: 'name',
      render: (text: string, record: FileItem) => (
        <Space>
          <span>{text}</span>
          {record.type.includes('image') && (
            <Tag color="blue">图片</Tag>
          )}
        </Space>
      ),
    },
    {
      title: '文件大小',
      dataIndex: 'size',
      key: 'size',
      render: (size: number) => formatFileSize(size),
    },
    {
      title: '文件类型',
      dataIndex: 'type',
      key: 'type',
      render: (type: string) => <Tag color="purple">{getFileType(type)}</Tag>,
    },
    {
      title: '上传时间',
      dataIndex: 'uploadTime',
      key: 'uploadTime',
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => (
        <Tag color={status === 'success' ? 'success' : 'error'}>
          {status === 'success' ? '成功' : '失败'}
        </Tag>
      ),
    },
    {
      title: '操作',
      key: 'action',
      render: (_: any, record: FileItem) => (
        <Space>
          <Button
            type="link"
            icon={<EyeOutlined />}
            onClick={() => handlePreview(record)}
          >
            预览
          </Button>
          <Button
            type="link"
            icon={<DownloadOutlined />}
            onClick={() => handleDownload(record)}
          >
            下载
          </Button>
          <Popconfirm
            title="确定要删除这个文件吗？"
            onConfirm={() => handleDelete(record.id)}
            okText="确定"
            cancelText="取消"
          >
            <Button type="link" danger icon={<DeleteOutlined />}>
              删除
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ]

  return (
    <div>
      <h2>文件上传</h2>
      <Card style={{ marginTop: 16 }}>
        <Space direction="vertical" style={{ width: '100%' }} size="large">
          <Card title="上传文件" type="inner">
            <Upload.Dragger {...uploadProps}>
              <p className="ant-upload-drag-icon">
                <UploadOutlined />
              </p>
              <p className="ant-upload-text">点击或拖拽文件到此区域上传</p>
              <p className="ant-upload-hint">
                支持单个或批量上传。严禁上传公司数据或其他带有版权的文件
              </p>
            </Upload.Dragger>
          </Card>

          <Card title="已上传文件" type="inner">
            <Table
              columns={columns}
              dataSource={uploadedFiles}
              rowKey="id"
              pagination={{
                pageSize: 10,
                showSizeChanger: true,
                showQuickJumper: true,
                showTotal: (total) => `共 ${total} 个文件`,
              }}
            />
          </Card>
        </Space>
      </Card>
    </div>
  )
}

export default FileUpload
