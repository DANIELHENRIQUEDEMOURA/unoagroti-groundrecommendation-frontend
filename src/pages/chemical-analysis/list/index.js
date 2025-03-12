import * as React from 'react';
import {useCallback, useEffect, useState} from "react";
import TableComponent from "../../../components/table";
import ApiService from "../../../service";
import {FORM_FIELD_TYPES} from "../../../components/form-builder/fields";

export default function ChemicalAnalysisListPage (){
    const [data, setData] = useState([]);
    const columns = [
        {name: 'grid', label: 'Grid / Talhão / Propriedade'},
        {name: 'name', label: 'Nome do laboratório'},
        {name: 'reportNumber', label: "número de relatório do laboratório"},
        {name: 'phWater', label: 'Ph em água'},
        {name: 'smp', label: 'Índice SMP' },
        {name: 'relationCmMg', label: 'Relação Ca/Mg' },
        {name: 'clay', label: 'Argila' },
        {name: 'organicMatter', label: 'Matéria orgânica' },
        {name: 'pMgL', label: 'P mg/l' },
        {name: 'kMgL', label: 'K mg/l' },
        {name: 'ctcDm3', label: 'CTC' },
    ];

    const getData = useCallback(async () => {
        let response = await ApiService.get('chemical-laboratory-report/')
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
        title={'Análises Química'}
    />
}
