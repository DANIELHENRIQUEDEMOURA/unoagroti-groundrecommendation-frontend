import * as React from 'react';
import {useCallback, useEffect, useState} from "react";
import TableComponent, {OptionsColumn} from "../../../components/table";
import ApiService from "../../../service";
import {
    AreaCondition,
    CurrentCulture,
    FirstSecondPlanting,
    ManagementSystem,
    PredecessorCulture
} from "../form/options";

export default function PlotListPage (){
    const [data, setData] = useState([]);
    const columns = [
        {
            name: "identifier",
            label: "Identificador",
        },
        {
            name: "farm",
            label: "Propriedade",
            options: {customBodyRender: (value)=>(<span>{value?.name}</span>)}
        },
        {
            name: "areaHectare",
            label: "Área(ha)",
        },
        {
            name: "plantDensityHectare",
            label: "Densidade de Plantas(ha)",
        },
        {
            name: "currentCulture",
            label: "Cultura",
            options: {customBodyRender: (value)=>OptionsColumn(value, CurrentCulture)},
        },
        {
            name: "numberOfPlanting",
            label: "Plantio",
            options: {customBodyRender: (value)=>OptionsColumn(value, FirstSecondPlanting)},
        },
        {
            name: "prntApplied",
            label: "PRNT(%)",
        },
        {
            name: "previousCulture",
            label: "Cultura antecedente",
            options: {customBodyRender: (value)=>OptionsColumn(value, PredecessorCulture)},
        },
        {
            name: "yieldExpect",
            label: "Expectativa de rendimento(kg)",
        },
        {
            name: "yieldActual",
            label: "Rendimento(kg)",
        },
        {
            name: "areaCondition",
            label: "Condição da área",
            options: {customBodyRender: (value)=>OptionsColumn(value, AreaCondition)},
        },
        {
            name: "managementSystem",
            label: "Sistema de manejo",
            options: {customBodyRender: (value)=>OptionsColumn(value, ManagementSystem)},
        }
    ];

    const getData = useCallback(async () => {
        let response = await ApiService.get('plot/')
        if (response?.status === 200 && response?.data?.data)
            for await (const item of response?.data?.data) {
                const farm = await ApiService.get(`farm/${item.farmId}`)
                if (farm?.status === 200 && farm?.data?.data)
                    item.farm = farm?.data?.data
            }
            setData(response?.data?.data)
    }, [])

    useEffect(()=>{
        getData();
    }, [getData]);


    return <TableComponent
        columns={columns}
        data={data}
        title={'Talhões'}
    />
}