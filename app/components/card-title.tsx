import {
    Icon,
    Text,
} from "@shopify/polaris";

import {
    DeleteIcon
} from '@shopify/polaris-icons';

interface PropTypes {
    title: string;
    removeItem: (num: number) => void;
    bundleLength: number;
    hideDelete?: boolean;
    num: number;
}
function CardTitle({
    title, removeItem, bundleLength, hideDelete = false, num,
}: PropTypes): JSX.Element {
    return (
        <div style={{ display: "flex", marginBottom: "1rem" }}>
            <Text variant="headingMd" as="h3">
                {title}
            </Text>
            <span style={{ flexGrow: 1 }} />

            {(!hideDelete && bundleLength > 1) && (
                <div
                    onClick={() => removeItem(num)}
                    style={{ cursor: "pointer" }}
                >
                    <Icon
                        source={DeleteIcon}
                        tone="critical"
                    />
                </div>
            )}
        </div>
    );
}

export default CardTitle;
