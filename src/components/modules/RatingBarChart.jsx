import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';

// #endregion
const RatingBarChart = ({ ratings }) => {

  return (
    <BarChart
      layout='vertical'
      style={{ width: '100%', maxHeight: '70vh', aspectRatio: 1.618 }}
      responsive
      data={ratings}
      margin={{
        top: 5,
        right: 0,
        left: 0,
        bottom: 5,
      }}
    >
      <CartesianGrid strokeDasharray="3 3" />
      <YAxis dataKey="name" type='category' reversed/>
      <XAxis type='number' />
      <Tooltip />
      <Legend />
      <Bar dataKey="count" fill="#05df72" barSize={40} radius={[0, 10, 10, 0]} />
    </BarChart>
  );
};

export default RatingBarChart;