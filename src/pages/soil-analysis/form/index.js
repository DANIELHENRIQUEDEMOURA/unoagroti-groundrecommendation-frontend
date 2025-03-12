import * as React from 'react';
import {FORM_FIELD_TYPES} from "../../../components/form-builder/fields";
import {DEFAULT_BUTTON_SET} from "../../../components/form-builder/buttons";
import FormBuilderComponent, {useQuery} from "../../../components/form-builder";
import {useCallback, useEffect, useState} from "react";
import ApiService from "../../../service";
import {format} from "date-fns";

export default function SoilAnalysisFormPage() {
    const [gridOptions, setGridOptions] = useState([{id: 0, name: 'Selecione uma propriedade primeiro'}]);
    const [chemicalOptions, setChemicalOptions] = useState([{id: 0, name: 'Selecione uma grade primeiro'}]);
    const [biologicalOptions, setBiologicalOptions] = useState([{id: 0, name: 'Selecione uma grade primeiro'}]);
    const [physicalOptions, setPhysicalOptions] = useState([{id: 0, name: 'Selecione uma grade primeiro'}]);
    const [agriculturalYearOptions, setAgriculturalYearOptions] = useState([{id: 0, name: 'Selecione um ano agrícola primeiro'}]);

    const getData = useCallback(async () => {
        const responseAgriculturalYear = await ApiService.get('agricultural-year/by-user');
        if (responseAgriculturalYear?.status === 200 && responseAgriculturalYear?.data?.data) {
            setAgriculturalYearOptions(responseAgriculturalYear.data.data.map((agriculturalYear) => {
                const formattedDate = new Date(agriculturalYear.harvestDate?.split('T')[0]).toLocaleDateString('pt-BR');
                return {value: agriculturalYear.id, name: agriculturalYear.platationType + ' - ' + formattedDate}
            }));
        }
    }, [])

    useEffect(() => {
        getData();
    }, [getData]);

    useEffect(async () => {
        const responseChemical = await ApiService.get(`chemical-laboratory-report`);
        const responseBiological = await ApiService.get(`biological-laboratory-report`);
        const responsePhysical = await ApiService.get(`physical-laboratory-report`);
        
        if (responseChemical?.status === 200 && responseChemical?.data?.data) 
            setChemicalOptions(responseChemical.data.data.map((chemical) => ({value: chemical.id, name: chemical.name})));
        
        if (responseBiological?.status === 200 && responseBiological?.data?.data) 
            setBiologicalOptions(responseBiological.data.data.map((biological) => ({value: biological.id, name: biological.name})));
        
        if (responsePhysical?.status === 200 && responsePhysical?.data?.data) 
            setPhysicalOptions(responsePhysical.data.data.map((physical) => ({value: physical.id, name: physical.name})));
    }, [])

    const onChangeFarm = useCallback(async (watch, setValue) => {
        const response = await ApiService.get(`grid/by-farm?farmId=${watch('farm').id}`)
        if (response?.status !== 200 || !response?.data?.data) return;
        setGridOptions(response.data.data.map((grid) => ({value: grid.id, name: grid.identifier})));
    }, [])

    const onChange = (watch, setValue)=>{
        if(!!watch('farm'))
            return onChangeFarm(watch, setValue);
    }

    const formMock = {
        id: 'soil-analysis-form',
        name: 'form',
        action: 'save-home',
        fields: [
            {
                name: 'farm',
                label: 'Propriedade',
                type: FORM_FIELD_TYPES.AUTOCOMPLETE,
                path: 'farm',
                optionKey: 'name',
                pathGet: 'farm',
                onChange
            },
            {
                name: "gridId",
                label: "Grid",
                type: FORM_FIELD_TYPES.SELECT,
                options: gridOptions,
                path: 'grid',
                pathGet: 'grid',
                optionTitle: 'name',
                valueToSend: 'id',
                onLoad: (data, takeValues) => {
                    takeValues.gridId = data.id;
                }
            },
            {
                name: "physicalLaboratoryReportId",
                label: "Análise Física",
                type: FORM_FIELD_TYPES.SELECT,
                options: physicalOptions,
                path: 'physicalLaboratoryReport',
                pathGet: 'physical-laboratory-report',
                optionTitle: 'name',
                valueToSend: 'id',
                onLoad: (data, takeValues) => {
                    takeValues.physicalLaboratoryReport = data.id;
                }
            },
            {
                name: "biologicalLaboratoryReportId",
                label: "Análise Biológica",
                type: FORM_FIELD_TYPES.SELECT,
                options: biologicalOptions,
                optionTitle: 'name',
                path: 'biologicalLaboratoryReport',
                pathGet: 'biological-laboratory-report',
                valueToSend: 'id',
                onLoad: (data, takeValues) => {
                    takeValues.biologicalLaboratoryReport = data.id;
                }
            },
            {
                name: "chemicalLaboratoryReportId",
                label: "Análise Química",
                type: FORM_FIELD_TYPES.SELECT,
                options: chemicalOptions,
                optionTitle: 'name',
                path: 'chemicalLaboratoryReport',
                pathGet: 'chemical-laboratory-report',
                valueToSend: 'id',
                onLoad: (data, takeValues) => {
                    takeValues.chemicalLaboratoryReport = data.id;
                }
            },
            {
                name: "agriculturalYearId",
                label: "Ano Agrícola",
                type: FORM_FIELD_TYPES.SELECT,
                options: agriculturalYearOptions,
                optionTitle: 'name',
                path: 'agriculturalYear',
                pathGet: 'agricultural-year',
                valueToSend: 'id',
                onLoad: (data, takeValues) => {
                    takeValues.agriculturalYear = {id: data.id, name: data.platationType};
                }
            },
            {
                name: "date",
                label: "Data de registro",
                type: FORM_FIELD_TYPES.DATE,
                defaultValue: format(new Date(), 'yyyy/MM/dd')
            }
        ],
        buttons: DEFAULT_BUTTON_SET
    }

    return <>
        <FormBuilderComponent form={formMock} title={'Cadastro de Análise de solo'}/>
    </>
}
