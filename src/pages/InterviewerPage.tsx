import React, { useState, useMemo } from 'react';
import { Table, Input, Select, Button, Space, Card, Typography, Badge, Avatar, Tooltip } from 'antd';
import { SearchOutlined, EyeOutlined, UserOutlined, FilterOutlined } from '@ant-design/icons';
import { motion } from 'framer-motion';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../store';
import { setFilters, setPagination, setSelectedCandidate } from '../store/slices/candidatesSlice';
import { setModal } from '../store/slices/uiSlice';
import { format, formatDistanceToNow } from 'date-fns';
import CandidateDetailModal from '../components/Modals/CandidateDetailModal';

const { Title, Text } = Typography;
const { Search } = Input;

const InterviewerPage: React.FC = () => {
  const dispatch = useDispatch();
  const { candidates, filters, pagination } = useSelector((state: RootState) => state.candidates);
  const [loading, setLoading] = useState(false);

  const filteredCandidates = useMemo(() => {
    return candidates.filter(candidate => {
      const matchesSearch = !filters.search || 
        candidate.name.toLowerCase().includes(filters.search.toLowerCase()) ||
        candidate.email.toLowerCase().includes(filters.search.toLowerCase());
      
      const matchesStatus = filters.status === 'all' || candidate.status === filters.status;
      
      const matchesScore = candidate.finalScore >= filters.scoreRange[0] && 
        candidate.finalScore <= filters.scoreRange[1];
      
      return matchesSearch && matchesStatus && matchesScore;
    });
  }, [candidates, filters]);

  const handleSearch = (value: string) => {
    dispatch(setFilters({ search: value }));
  };

  const handleStatusFilter = (value: string) => {
    dispatch(setFilters({ status: value as any }));
  };

  const handleViewCandidate = (candidate: any) => {
    dispatch(setSelectedCandidate(candidate));
    dispatch(setModal({ modal: 'candidateDetail', open: true }));
  };

  const getScoreColor = (score: number) => {
    if (score >= 85) return '#10B981';
    if (score >= 70) return '#3B82F6';
    if (score >= 55) return '#F59E0B';
    return '#EF4444';
  };

  const getScoreStatus = (score: number) => {
    if (score >= 85) return 'Excellent';
    if (score >= 70) return 'Good';
    if (score >= 55) return 'Average';
    return 'Poor';
  };

  const columns = [
    {
      title: 'Candidate',
      dataIndex: 'name',
      key: 'name',
      render: (name: string, record: any) => (
        <Space>
          <Avatar 
            size="large" 
            style={{ 
              background: 'linear-gradient(135deg, #2563EB 0%, #1E40AF 100%)',
              fontWeight: 600 
            }}
          >
            {name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)}
          </Avatar>
          <div>
            <Text strong style={{ fontSize: '16px' }}>{name}</Text>
            <br />
            <Text type="secondary" style={{ fontSize: '14px' }}>{record.email}</Text>
          </div>
        </Space>
      ),
      sorter: (a: any, b: any) => a.name.localeCompare(b.name),
    },
    {
      title: 'Phone',
      dataIndex: 'phone',
      key: 'phone',
      render: (phone: string) => (
        <Text style={{ fontFamily: 'monospace' }}>{phone}</Text>
      ),
    },
    {
      title: 'Score',
      dataIndex: 'finalScore',
      key: 'finalScore',
      render: (score: number) => (
        <div style={{ textAlign: 'center' }}>
          <div
            style={{
              width: '60px',
              height: '60px',
              borderRadius: '50%',
              background: `conic-gradient(${getScoreColor(score)} ${score * 3.6}deg, #f0f0f0 0deg)`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 4px',
              position: 'relative',
            }}
          >
            <div
              style={{
                width: '46px',
                height: '46px',
                borderRadius: '50%',
                background: '#fff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '14px',
                fontWeight: 700,
                color: getScoreColor(score),
              }}
            >
              {score}%
            </div>
          </div>
          <Text type="secondary" style={{ fontSize: '12px' }}>
            {getScoreStatus(score)}
          </Text>
        </div>
      ),
      sorter: (a: any, b: any) => a.finalScore - b.finalScore,
      defaultSortOrder: 'descend' as const,
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => (
        <Badge
          status={status === 'completed' ? 'success' : 'processing'}
          text={status === 'completed' ? 'Completed' : 'In Progress'}
        />
      ),
      filters: [
        { text: 'Completed', value: 'completed' },
        { text: 'In Progress', value: 'in-progress' },
      ],
      onFilter: (value: any, record: any) => record.status === value,
    },
    {
      title: 'Last Active',
      dataIndex: 'lastActive',
      key: 'lastActive',
      render: (date: string) => (
        <Tooltip title={format(new Date(date), 'PPpp')}>
          <Text type="secondary">
            {formatDistanceToNow(new Date(date), { addSuffix: true })}
          </Text>
        </Tooltip>
      ),
      sorter: (a: any, b: any) => new Date(a.lastActive).getTime() - new Date(b.lastActive).getTime(),
    },
    {
      title: 'Actions',
      key: 'actions',
      render: (_: any, record: any) => (
        <Button
          type="primary"
          icon={<EyeOutlined />}
          onClick={() => handleViewCandidate(record)}
          style={{
            borderRadius: '8px',
            background: 'linear-gradient(135deg, #2563EB 0%, #1E40AF 100%)',
            border: 'none',
          }}
        >
          View Details
        </Button>
      ),
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      style={{ padding: '24px' }}
    >
      <Space direction="vertical" size="large" style={{ width: '100%' }}>
        {/* Header */}
        <div>
          <Title level={2} style={{ marginBottom: '8px', color: '#1E40AF' }}>
            Candidate Dashboard
          </Title>
          <Text type="secondary" style={{ fontSize: '16px' }}>
            Review and manage interview candidates
          </Text>
        </div>

        {/* Filters */}
        <Card style={{ borderRadius: '12px' }}>
          <Space size="middle" wrap>
            <Search
              placeholder="Search candidates..."
              allowClear
              enterButton={<SearchOutlined />}
              size="large"
              style={{ width: 300 }}
              onSearch={handleSearch}
              onChange={(e) => !e.target.value && handleSearch('')}
            />
            
            <Select
              placeholder="Filter by status"
              size="large"
              style={{ width: 200 }}
              value={filters.status}
              onChange={handleStatusFilter}
              options={[
                { label: 'All Candidates', value: 'all' },
                { label: 'Completed', value: 'completed' },
                { label: 'In Progress', value: 'in-progress' },
              ]}
            />

            <Button
              icon={<FilterOutlined />}
              size="large"
              style={{ borderRadius: '8px' }}
            >
              More Filters
            </Button>
          </Space>
        </Card>

        {/* Statistics */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
          <Card style={{ borderRadius: '12px', textAlign: 'center' }}>
            <Text type="secondary">Total Candidates</Text>
            <div style={{ fontSize: '32px', fontWeight: 700, color: '#2563EB' }}>
              {candidates.length}
            </div>
          </Card>
          
          <Card style={{ borderRadius: '12px', textAlign: 'center' }}>
            <Text type="secondary">Completed</Text>
            <div style={{ fontSize: '32px', fontWeight: 700, color: '#10B981' }}>
              {candidates.filter(c => c.status === 'completed').length}
            </div>
          </Card>
          
          <Card style={{ borderRadius: '12px', textAlign: 'center' }}>
            <Text type="secondary">In Progress</Text>
            <div style={{ fontSize: '32px', fontWeight: 700, color: '#F59E0B' }}>
              {candidates.filter(c => c.status === 'in-progress').length}
            </div>
          </Card>
          
          <Card style={{ borderRadius: '12px', textAlign: 'center' }}>
            <Text type="secondary">Average Score</Text>
            <div style={{ fontSize: '32px', fontWeight: 700, color: '#64748B' }}>
              {candidates.length > 0 
                ? Math.round(candidates.reduce((sum, c) => sum + c.finalScore, 0) / candidates.length)
                : 0}%
            </div>
          </Card>
        </div>

        {/* Candidates Table */}
        <Card style={{ borderRadius: '12px' }}>
          <Table
            columns={columns}
            dataSource={filteredCandidates}
            rowKey="id"
            loading={loading}
            pagination={{
              current: pagination.page,
              pageSize: pagination.limit,
              total: filteredCandidates.length,
              showSizeChanger: true,
              showQuickJumper: true,
              showTotal: (total, range) => 
                `${range[0]}-${range[1]} of ${total} candidates`,
              onChange: (page, pageSize) => {
                dispatch(setPagination({ page, limit: pageSize }));
              },
            }}
            scroll={{ x: 1000 }}
            style={{ 
              borderRadius: '8px',
            }}
            rowClassName={(record, index) => 
              index % 2 === 0 ? 'table-row-light' : 'table-row-dark'
            }
            onRow={(record) => ({
              style: { cursor: 'pointer' },
              onMouseEnter: (e) => {
                e.currentTarget.style.backgroundColor = '#f8fafc';
              },
              onMouseLeave: (e) => {
                e.currentTarget.style.backgroundColor = '';
              },
            })}
          />
        </Card>
      </Space>

      <CandidateDetailModal />

      <style>{`
        .table-row-light:hover {
          background-color: #f8fafc !important;
        }
        .table-row-dark:hover {
          background-color: #f8fafc !important;
        }
        .ant-table-tbody > tr > td {
          border-bottom: 1px solid #f0f0f0;
          padding: 16px;
        }
        .ant-table-thead > tr > th {
          background: #fafafa;
          border-bottom: 2px solid #e5e7eb;
          font-weight: 600;
          color: #374151;
        }
      `}</style>
    </motion.div>
  );
};

export default InterviewerPage;