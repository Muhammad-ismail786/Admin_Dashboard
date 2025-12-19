'use client';
import {LineChart,Line, XAxis, YAxis,CartesianGrid, ResponsiveContainer} from 'recharts';
import {Card,CardContent,CardDescription,CardHeader, CardTitle} from '@/components/ui/card';
import Data from '@/data/analytics';

const AnalyticsChart = () => {
    return <>   
    <Card>
        <CardHeader>
            <CardTitle>Analytics for this year</CardTitle>
            <CardDescription>
                view per month
            </CardDescription>
            <CardContent>
                <div style={{ width: '100%', height: 300 }}>
                <ResponsiveContainer>
                    <LineChart width={1100} height={300} data={Data}>
                        <Line type='monotone' dataKey='uv' stroke='#8884d8'>
                            <CartesianGrid stroke='#ccc' strokeDasharray='5 5'/>
                            <XAxis dataKey='name'/>
                            <YAxis/>
                        </Line>
                    </LineChart>
                </ResponsiveContainer>
                </div>
                
            </CardContent>
        </CardHeader>
    </Card>
    </>
}
 
export default AnalyticsChart;