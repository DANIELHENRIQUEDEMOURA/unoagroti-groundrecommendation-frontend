import * as React from 'react';
import {useCallback, useEffect, useState} from "react";
import TableComponent from "../../../components/table";
import ApiService from "../../../service";

export default function GridListPage (){
    const [data, setData] = useState([]);
    const columns = [
        {
            name: "identifier",
            label: "Identificador",
        },
        {
            name: "plot",
            label: "Talhão / Propriedade",
            options: {customBodyRender: (value)=>(<span>{value?.identifier}</span>)}
        },
        {
            name: "latitude",
            label: "Latitude",
        },
        {
            name: "longitude",
            label: "Longitude",
        },
        {
            name: "areaHectare",
            label: "Área(ha)",
        }
    ];

    const getData = useCallback(async () => {
        let response = await ApiService.get('grid/')
        if (response?.status === 200 && response?.data?.data)
            for await (const item of response?.data?.data) {
                const plot = await ApiService.get(`plot/${item.plotId}`)
                if (plot?.status === 200 && plot?.data?.data)
                    item.plot = plot?.data?.data
            }
            setData(response?.data?.data)
    }, [])
    useEffect(()=>{
        getData();
    }, [getData]);


    return <TableComponent
        columns={columns}
        data={data}
        title={'Grids'}
    />
}
