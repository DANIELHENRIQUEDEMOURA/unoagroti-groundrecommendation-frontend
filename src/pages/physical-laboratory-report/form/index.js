import * as React from 'react';
import {FORM_FIELD_TYPES} from "../../../components/form-builder/fields";
import {DEFAULT_BUTTON_SET} from "../../../components/form-builder/buttons";
import FormBuilderComponent, {useQuery} from "../../../components/form-builder";
import validators from "../../../components/form-builder/validators";
import {useCallback, useState} from "react";
import ApiService from "../../../service";
import {format} from "date-fns";

export default function PhysicalLabReportFormPage() {
    const [gridOptions, setGridOptions] = useState([{id: 0, name: 'Selecione uma propriedade primeiro'}]);

    const onChangeFarm = useCallback(async (watch, setValue) => {
        if(!watch('farm')) return;
        const response = await ApiService.get(`grid/by-farm?farmId=${watch('farm').id}`)
        if (response?.status !== 200 || !response?.data?.data) return;
        setGridOptions(response.data.data.map((grid) => ({value: grid.id, name: grid.identifier})));
    }, [])

    const onChange = (watch, setValue)=>{
        if(watch('farm'))
            onChangeFarm(watch, setValue);
    }

    const formMock = {
        id: 'form',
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
                name: 'gridId',
                label: 'Grid',
                type: FORM_FIELD_TYPES.SELECT,
                options: gridOptions,
                path: 'grid',
                optionTitle: 'name',
                valueToSend: 'id'
            },
            {
                name: 'analysisDate',
                label: "Data análise",
                type: FORM_FIELD_TYPES.DATE,
                validators: {
                    required: validators.required(),
                },
                defaultValue: null
            },
            {
                name: 'registerDate',
                label: "Data de registo",
                type: FORM_FIELD_TYPES.DATE,
                validators: {
                    required: validators.required(),
                },
                defaultValue: format(new Date(), 'yyyy/MM/dd')
            },
            {
                name: 'name',
                label: "Laboratório",
                type: FORM_FIELD_TYPES.TEXT,
                validators: {
                    required: validators.required(),
                },
            },
            {
                name: 'reportNumber',
                label: "Número de relatório do laboratório",
                validators: {
                    required: validators.required(),
                },
                type: FORM_FIELD_TYPES.TEXT
            },
            {
                name: 'sampleNumber',
                label: "Número da amostra do laboratório",
                validators: {
                    required: validators.required(),
                },
                type: FORM_FIELD_TYPES.TEXT
            },
            {
                name: 'sand',
                label: "Areia",
                type: FORM_FIELD_TYPES.NUMBER,
                validators: {
                    required: validators.required(),
                },
            },
            {
                name: 'clay',
                label: "Argila",
                validators: {
                    required: validators.required(),
                },
                type: FORM_FIELD_TYPES.NUMBER
            },
            {
                name: 'silt',
                label: "Lodo",
                type: FORM_FIELD_TYPES.NUMBER,
                validators: {
                    required: validators.required(),
                },
            },
        ],
        buttons: DEFAULT_BUTTON_SET //ARRAY WITH THE BUTTONS TO ADD (SEE FormButtonComponent TO FIND DOC)
    }

    return <FormBuilderComponent form={formMock} title={'Cadastro de Análise Física'}/>
}
