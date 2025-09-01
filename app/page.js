import React from 'react';
import { Table } from 'antd';

const columns = [
  {
    title: 'Name',
    dataIndex: 'name',
    key: 'name',
  },
  {
    title: 'Class',
    dataIndex: 'class',
    key: 'class',
  },
  {
    title: 'Score',
    dataIndex: 'score',
    key: 'score',
  },
];

const dataSource = [
  {
    key: '1',
    name: 'Abigail Milka Kornelius',
    class: '9',
    score: 75,
  },
  {
    key: '2',
    name: 'Felicia Audrey',
    class: '9',
    score: 80,
  },
  {
    key: '3',
    name: 'Irene Djaya',
    class: '10',
    score: 85,
  },
  {
    key: '4',
    name: 'Jenifer',
    class: '9',
    score: 90,
  },
  {
    key: '5',
    name: 'Jesslyn Amanda',
    class: '9',
    score: 95,
  },
];

export default function TableBasic() {
  return (
    <div style={{ padding: '24px' }}>
      <Table columns={columns} dataSource={dataSource} />
    </div>
  );
};