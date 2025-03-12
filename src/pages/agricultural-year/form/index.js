import * as React from 'react';
import { FORM_FIELD_TYPES } from "../../../components/form-builder/fields";
import { DEFAULT_BUTTON_SET } from "../../../components/form-builder/buttons";
import FormBuilderComponent from "../../../components/form-builder";
import validators from "../../../components/form-builder/validators";

export default function AgriculturalYearFormPage() {
    const formMock = {
        id: 'AgriculturalYear',
        name: 'AgriculturalYear',
        action: 'save-home',
        fields: [
            {
                name: 'platationType',
                label: 'Tipo ano agrícola',
                type: FORM_FIELD_TYPES.TEXT,
                validators: {
                    required: validators.required(),
                }
            },
            {
                name: 'seed',
                label: 'Semente',
                type: FORM_FIELD_TYPES.TEXT,
                validators: {
                    required: validators.required(),
                }
            },
            {
                name: 'hasvestBags',
                label: 'Sacas colhidas',
                type: FORM_FIELD_TYPES.NUMBER,
                defaultValue: 0
            },
            {
                name: 'platationDate',
                label: 'Data plantio',
                type: FORM_FIELD_TYPES.DATE,
                defaultValue: null
            },
            {
                name: 'harvestDate',
                label: 'Data colheita',
                type: FORM_FIELD_TYPES.DATE,
                defaultValue: null
            },
        ],
        buttons: DEFAULT_BUTTON_SET
    }

    return <FormBuilderComponent form={formMock} title={'Cadastro de Ano Agrícola'} />
}
