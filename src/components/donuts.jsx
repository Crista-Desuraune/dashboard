import { Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import data from '../data/data.json';

const donnees = data.donuts;

export default function Donuts() {
    return (
        <div className='z-10' style={{ width: '100%', height: 200, marginTop : 80 }}>
            <h2 className='text-xl py-3'>Part de style musical écouté (sur 100%)</h2>
            <ResponsiveContainer width="100%" height="100%">
                <PieChart width={400} height={400} margin={{
                    top: 5,
                    right: 20,
                    left: 10,
                    bottom: 5,
                }}>
                    <Pie
                    dataKey="part"
                    isAnimationActive={true}
                    data={donnees}
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    fill="#274C77"
                    label
                    />
                    <Tooltip />

                </PieChart>
            </ResponsiveContainer>
        </div>
    );
}
