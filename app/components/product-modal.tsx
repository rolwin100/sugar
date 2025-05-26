import { useNavigate } from '@remix-run/react';
import { Modal, TitleBar, useAppBridge } from '@shopify/app-bridge-react';
import { Form, Icon, OptionList, TextField, Thumbnail } from '@shopify/polaris';
import { ImageMagicIcon } from "@shopify/polaris-icons";
import type { GetProductsQuery } from 'app/types/admin.generated';
import type { SyntheticEvent } from 'react';
import { useState } from 'react';

type ProductNode = NonNullable<GetProductsQuery["products"]>["nodes"][number];

interface PropTypes {
    productsData: ProductNode[] | null;
    query: string | null;
    fetchProducts: (query: string) => void;
}

export default function ProductModal({ productsData, query, fetchProducts }: PropTypes) {
    const products: {
        label: string;
        value: string;
        media: JSX.Element;
    }[] = [];
    const navigate = useNavigate();
    console.log("productsData", productsData);
    const media = (source: string | undefined) => {
        if (source) { return <Thumbnail source={source} alt="" size="small" />; }
        return <span style={{ width: "2.5rem", display: "block" }}><Icon source={ImageMagicIcon} tone="magic" /></span>;
    };
    (productsData || []).forEach((val: ProductNode) => {
        let imageUrl: string | undefined = undefined;
        const firstMedia = val?.media?.nodes[0];
        if (firstMedia && 'image' in firstMedia && firstMedia.image) {
            imageUrl = firstMedia.image.url;
        }
        products.push({
            label: `${val.title}`,
            value: `${val.handle}`,
            media: media(imageUrl),
        });
    });
    const shopify = useAppBridge();
    const [input, setInput] = useState(query || '');
    const [selectedProduct, setSelectedProduct] = useState<string[]>([]);

    const handleInput = (value: string) => {
        setInput(value);
        fetchProducts(value);
    };
    const handleSubmit = (event: SyntheticEvent) => {
        event.preventDefault();
    }

    const onContinue = () => {
        navigate(`/app/bundle/${selectedProduct[0]}`)
        shopify.modal.hide('product-modal')
    }
    return (
        <>
            <Modal id="product-modal">
                <div style={{ padding: '20px' }}>
                    <div style={{ padding: '0.375rem' }}>
                        <TextField
                            value={input}
                            onChange={handleInput}
                            type="text"
                            label="Search products by title (Enter the product title)"
                            autoComplete='off'
                        />
                    </div>
                    <Form onSubmit={handleSubmit}>
                        <OptionList
                            title="Select a product and click continue."
                            onChange={setSelectedProduct}
                            options={products}
                            selected={selectedProduct}
                            verticalAlign="center"
                        />
                    </Form>
                </div>
                <TitleBar title="Product Modal">
                    <button onClick={() => shopify.modal.hide('product-modal')}>Close</button>
                    <button
                        variant="primary"
                        onClick={() => onContinue()}
                        disabled={!selectedProduct.length}
                    >
                        Continue
                    </button>
                </TitleBar>
            </Modal>
        </>
    );
}
