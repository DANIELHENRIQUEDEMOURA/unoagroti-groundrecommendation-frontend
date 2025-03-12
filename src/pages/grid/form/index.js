import * as React from 'react';
import {FORM_FIELD_TYPES} from "../../../components/form-builder/fields";
import {DEFAULT_BUTTON_SET} from "../../../components/form-builder/buttons";
import FormBuilderComponent from "../../../components/form-builder";
import validators from "../../../components/form-builder/validators";

export default function GridFormPage() {
    const formMock = {
        id: 'form',
        name: 'form',
        action: 'save-home',
        fields: [
            {
                name: 'identifier',
                label: 'Identificador',
                type: FORM_FIELD_TYPES.TEXT
            },
            {
                name: 'plotId',
                label: 'Talhão',
                validators: {
                    required: validators.required(),
                },
                type: FORM_FIELD_TYPES.AUTOCOMPLETE,
                path: 'plot',
                valueToSend: 'id',
                pathGet: 'plot',
                optionKey: 'identifier',
            },
            {
                name: 'latitude',
                label: 'Latitude',
                type: FORM_FIELD_TYPES.TEXT,
            },
            {
                name: 'longitude',
                label: 'Longitude',
                type: FORM_FIELD_TYPES.TEXT,
            },
            {
                name: 'areaHectare',
                label: 'Área(ha)',
                type: FORM_FIELD_TYPES.NUMBER,
                defaultValue: 0
            },
        ],
        buttons: DEFAULT_BUTTON_SET
    }

    return <FormBuilderComponent form={formMock} title={'Cadastro de Grid'} />
}
