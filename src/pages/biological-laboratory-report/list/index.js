import * as React from 'react';
import {useCallback, useEffect, useState} from "react";
import TableComponent from "../../../components/table";
import ApiService from "../../../service";

export default function BiologicalLabReportListPage (){
    const [data, setData] = useState([]);
    const columns = [
        {
            name: "grid",
            label: "Grid / Talhão / Propriedade",
        },
        {
            name: 'name',
            label: "Nome Laboratório",
        },
        {
            name: 'reportNumber',
            label: "número de relatório do laboratório",
        },
        {
            name: 'cbm',
            label: "CBM",
        },
        {
            name: 'betaGlucosidase',
            label: "Beta Glucosidase",
        },
        {
            name: 'airPhosphatase',
            label: "Arifosfatase",
        },
        {
            name: 'acidPhosphatase',
            label: "Fosfatase Ácida",
        },
        {
            name: 'organicMatter',
            label: "Matéria Orgânica",
        },
    ];

    const getData = useCallback(async () => {
        let response = await ApiService.get('biological-laboratory-report')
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
        title={'Análises Biológicas'}
    />
}
