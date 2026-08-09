import { EditableGlobal } from "../models/editable-global";
import { TableButton } from "../models/table-button";
import { EntityDefin } from "./entity-defin";

export interface PageConfig {
    tableButton: TableButton,
    editableConfig: EntityDefin,
}
