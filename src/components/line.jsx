import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import data from '../data/data.json';

const donnees = data.revenus;

export default function LineCharts() {

  return (
    <div className='z-10' style={{ width: '100%', height: 300}}>
      <h2 className='text-xl py-3'>Revenus par jour (30 derniers jours)</h2>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          width='auto'
          height={300}
          data={donnees}
          margin={{
            top: 5,
            right: 20,
            left: 10,
            bottom: 5,
          }
          
        }
        >
          <CartesianGrid strokeDasharray="5 5" />
          <XAxis dataKey="date" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Line type="monotone" dataKey="montant" stroke="#274C77" activeDot={{ r: 6 }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}