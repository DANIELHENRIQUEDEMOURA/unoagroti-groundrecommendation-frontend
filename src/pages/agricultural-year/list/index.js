import * as React from 'react';
import {useCallback, useEffect, useState} from "react";
import TableComponent from "../../../components/table";
import ApiService from "../../../service";

export default function AgriculturalYearListPage (){
    const [data, setData] = useState([]);
    const columns = [
        {
            name: "platationType",
            label: "Tipo de plantio",
        },
        {
            name: "seed",
            label: "Semente",
        },
        {
            name: "hasvestBags",
            label: "Sacas colhidas",
        },
        {
            name: "platationDate",
            label: "Data de plantio",
            options: {customBodyRender: (value)=> new Date(value).toLocaleDateString('pt-BR')}
        },
        {
            name: "harvestDate",
            label: "Data de colheita",
            options: {customBodyRender: (value)=> new Date(value).toLocaleDateString('pt-BR')}
        }
    ];

    const getData = useCallback(async () => {
        let response = await ApiService.get('agricultural-year/')
        if (response?.status === 200 && response?.data?.data)
            setData(response?.data?.data)
    }, [])

    useEffect(()=>{
        getData();
    }, [getData]);


    return <TableComponent
        columns={columns}
        data={data}
        title={'Anos Agrícolas'}
    />
}
