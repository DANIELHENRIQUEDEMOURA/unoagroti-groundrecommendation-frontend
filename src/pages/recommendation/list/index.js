import * as React from 'react';
import {useCallback, useEffect, useState} from "react";
import TableComponent from "../../../components/table";
import ApiService from "../../../service";
import VisibilityIcon from "@material-ui/icons/Visibility";
import {useHistory} from "react-router-dom";


export default function RecommendationReportPage (){
    const [data, setData] = useState({});
    let history = useHistory();
    const columns = [
        {
            name: "Plot",
            label: "Grid / Talhão / Propriedade",
            options: {customBodyRender: (value)=> value?.identifier}
        },
        {
            name: "updated_at",
            label: "Data gerado",
            options: {customBodyRender: (value)=> new Date(value).toLocaleDateString('pt-BR')}
        },
        {
            name: "npk",
            label: "NPK",
            options: {customBodyRender: (value)=>(<span>{value?.recommendedFormula?.join('-')}</span>)}
        },
        {
            name: "iqs",
            label: "IQS",
            options: {customBodyRender: (value)=>(<span>{value?.iqs?.value}</span>)}
        },
        {
            name: "soilTexture",
            label: "Classe de solo",
            options: {customBodyRender: (value)=>(<span>{value?.generalName}</span>)}
        }
    ];

    const getData = useCallback(async () => {
        let response = await ApiService.get('recommendation/')
        if (response?.status === 200)
            response?.data && setData(response?.data)
    }, [])

    useEffect(()=>{
        getData();
    }, [getData]);

    const customAction = {
        "action": async (listIds, values) => {
            for (let index in listIds) {
                let itemId = listIds[index];
                history.push(history.location.pathname.replace('list', 'report')+`?id=${itemId}`);
            }
        },
        "icon": (<VisibilityIcon/>),
        "label": "Visualizar Relatório"
    }

    return <TableComponent
        columns={columns}
        data={data?.data || []}
        title={'Recomendações'}
        enableEditAction={false}
        enableCreateAction={false}
        customAction={customAction}
    />
}
