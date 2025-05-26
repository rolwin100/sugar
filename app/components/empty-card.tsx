import React from "react";
import {
    Card,
    EmptyState,
} from "@shopify/polaris";

interface EmptyStateCardProps {
    onAction: () => void;
}
/**
 * EmptyStateCard component
 * @param {Object} props - The component props
 * @param {Function} props.onAction - The function to call when the action button is clicked
 * @returns {JSX.Element} The rendered component
 */
function EmptyStateCard({ onAction }: EmptyStateCardProps): JSX.Element {
    return (
        <Card>
            <EmptyState
                heading="Create bundle for your products"
                /* This button will take the user to a Create a QR code page */
                action={{
                    content: "Create bundle",
                    onAction,
                }}
                image="https://cdn.shopify.com/s/files/1/0262/4071/2726/files/emptystate-files.png"
            >
                <p>
                    Increase your sales by creating a bundle of your products. You can create a bundle of any product in your store and sell it as a single product.
                </p>
            </EmptyState>
        </Card>
    );
}

export default EmptyStateCard;
