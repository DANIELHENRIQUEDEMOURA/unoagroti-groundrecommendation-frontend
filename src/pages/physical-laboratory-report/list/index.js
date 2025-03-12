import * as React from 'react';
import {useCallback, useEffect, useState} from "react";
import TableComponent, {DateColumn} from "../../../components/table";
import ApiService from "../../../service";

export default function PhysicalLabReportListPage (){
    const [data, setData] = useState([]);
    const columns = [
        {
            name: "grid",
            label: "Grid / Talhão / Propriedade",
        },
        {
            name: "name",
            label: "Laboratório",
        },
        {
            name: "reportNumber",
            label: "Número de relatório do laboratório",
        },
        {
            name: "sand",
            label: "Areia",
        },
        {
            name: "clay",
            label: "Argila",
        },
        {
            name: "silt",
            label: "Lodo",
        }
    ];

    const getData = useCallback(async () => {
        let response = await ApiService.get('physical-laboratory-report')
        if (response?.status === 200 && response?.data?.data) {
            const promises = response?.data?.data.map(async (item) => {
                const grid = await ApiService.get(`grid/include-plot/${item.gridId}`)
                console.log({grid})
                console.log(grid.data.data.identifier, grid.data.data.Plot.identifier, grid.data.data.Plot.Farm.name)
                return {
                    ...item,
                    grid: grid.data.data.identifier + ' - ' + grid.data.data.Plot.identifier + ' - ' + grid.data.data.Plot.Farm.name
                }
            });
            const data = await Promise.all(promises);
            setData(data);
        }
    }, [])

    useEffect(()=>{
        getData();
    }, [getData]);


    return <TableComponent
        columns={columns}
        data={data}
        title={'Análises Físicas'}
    />
}
