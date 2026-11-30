import ReactECharts from "echarts-for-react";

type  echartProps={
    dataName:string[];
    dataValue:number[];
    dataType:"money"|"people";
}

const echart = (props: echartProps) =>{

    const option= {
        yAxis: {
            type: 'category',
            data: props.dataName,
            axisLabel: {
                fontFamily: 'Poppins',
                fontSize: 14,
                color: 'rgb(2, 13, 73)'
            }
        },
        xAxis: {
            type: 'value',
            axisLabel:{
                show:false
            },
            
 
        },
        series: [
            {
                data: props.dataValue,
                type: 'bar',
                color: 'rgb(0, 106, 99)',
                showBackground: true,
                backgroundStyle: {
                    color: 'rgba(19, 129, 9, 0.3)'
                },
                barCategoryGap: '70%',
                label: {
                    show: true,
                    position: ['100%', 0],
                    align: 'right',
                    verticalAlign: 'bottom',
                    formatter: (params:any)=>{
                        return props.dataType === "money"? `R$: ${params.value}`: `${params.value} Senadores`
                    },
                    textStyle:{
                        fontFamily: "Poppins",
                        color:'rgb(2, 13, 73)',
                        fontSize: 20
                        
                    },
                }
            },
            
        ]
    };

    return(
        <ReactECharts style={{
            height:"1400px",
        }} option={option}/>
    )
}

export default echart;