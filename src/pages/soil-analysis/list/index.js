import * as React from 'react';
import {useCallback, useEffect, useState} from "react";
import TableComponent from "../../../components/table";
import ApiService from "../../../service";
import PieChartIcon from "@material-ui/icons/PieChart";
import {useHistory} from "react-router-dom";

export default function SoilAnalysisListPage () {
    const [data, setData] = useState([]);
    let history = useHistory();
    const columns = [
        {name: 'grid', label: 'Grid / Talhão / Propriedade'},
        {
            name: "physicalLaboratoryReportId",
            label: "Análise Física",
        },
        {
            name: "biologicalLaboratoryReportId",
            label: "Análise Biológica",
        },
        {
            name: "chemicalLaboratoryReportId",
            label: "Análise Química",
        },
        {
            name: "agriculturalYear",
            label: "Ano Agrícola",
        },
        {
            name: "registerDate",
            label: "Data de registro",
        }
    ];

    const customAction = {
        "action": async (listIds, values) => {
            for (let index in listIds) {
                let recommendationPath = 'recommendation';
                let itemId = listIds[index];
                let recommendationData = {
                    "soil_analysis": {
                        "id": itemId
                    },
                    "npk": "",
                    "iqs": "",
                    "soil_class": "",
                    "date": (new Date(Date.now())).toLocaleDateString()
                }
                let response = await ApiService.post(recommendationData, `${recommendationPath}/`)
                if (response?.status == 200) {
                    const idRecommendation = response.data.id;
                    history.push(`/report/${recommendationPath}`+`?id=${idRecommendation}`);
                }
            }
        },
        "icon": (<PieChartIcon/>),
        "label": "Gerar Relatório"
    };

    const getData = useCallback(async () => {
        let response = await ApiService.get('soil-analysis/')
        if (response?.status === 200 && response?.data?.data) {
            const promises = response?.data?.data.map(async (item) => {
                const grid = await ApiService.get(`grid/include-plot/${item.gridId}`)
                const agriculturalYear = await ApiService.get(`agricultural-year/${item.agriculturalYearId}`)
                const chemicalLaboratoryReport = await ApiService.get(`chemical-laboratory-report/${item.chemicalLaboratoryReportId}`)
                const biologicalLaboratoryReport = await ApiService.get(`biological-laboratory-report/${item.biologicalLaboratoryReportId}`)
                const physicalLaboratoryReport = await ApiService.get(`physical-laboratory-report/${item.physicalLaboratoryReportId}`)
                return {
                    ...item,
                    grid: grid.data.data.identifier + ' - ' + grid.data.data.Plot.identifier + ' - ' + grid.data.data.Plot.Farm.name,
                    agriculturalYear: agriculturalYear.data.data.platationType,
                    chemicalLaboratoryReport: chemicalLaboratoryReport.data.data.name,
                    biologicalLaboratoryReport: biologicalLaboratoryReport.data.data.name,
                    physicalLaboratoryReport: physicalLaboratoryReport.data.data.name,
                    registerDate: new Date(item.date.split('T')[0]).toLocaleDateString('pt-BR')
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
        title={'Análises de solo'}
        customAction={customAction}
    />
}
