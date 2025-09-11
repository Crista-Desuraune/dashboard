import { BarChart, Bar, Rectangle, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import data from '../data/data.json';

const donnees = data.columns;

export default function BarColumn() {
  return (
    <div className='z-10' style={{ width: '100%', height: 300 , marginTop : 80, marginBottom : 80}}>
      <h2 className='text-xl py-3'>Nouveaux abonnements par semaine (8 dernières semaines)</h2>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          width='100%'
          height={300}
          data={donnees}
          margin={{
            top: 5,
            right: 30,
            left: 20,
            bottom: 5,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="semaine" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="abonnements" fill="#6096BA" activeBar={<Rectangle fill="#E7ECEF" stroke="#8B8C89" />} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
