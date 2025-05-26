import { BlockStack, Card, Checkbox, Form, Grid, Layout, Page, PageActions, TextField } from "@shopify/polaris";
import { PlusIcon } from "@shopify/polaris-icons";
import type {
    SubmitResult
} from "@shopify/react-form";
import {
    useForm,
    useDynamicList,
    useField
} from "@shopify/react-form";
import { isImageUrlValid } from "app/utils/someHandyFunctions";
import CardTitle from "app/components/card-title";

export default function Bundle() {
    const onSubmit = (body: any): Promise<SubmitResult> => {
        console.log("body", body);
        return body
    };
    const initialValues = {
        title: "",
        thumbnailUrl: "",
        price: "",
        ribbonText: "",
        comparedPrice: "",
        numberOfProductsInBundle: "",
        mostPopular: false
    };
    const emptyCardFactory = () => (initialValues);

    const { fields, addItem, removeItem } = useDynamicList({
        list: [{ ...initialValues }],
        validates: {
            title: (val) => {
                if (!val) { return "Field is required"; }
            },
            price: (val) => {
                if (!val) { return "Field is required"; }
                if (val && parseInt(val) <= 0) { return "Price should be greater than 0"; }
            },
            thumbnailUrl: (val) => {
                if (val && !isImageUrlValid(val)) { return "Please add a valid image URL"; }
            },
            numberOfProductsInBundle: (val) => {
                if (!val) { return "Field is required"; }
                if (val && parseInt(val) <= 0) { return "Field should be greater than 0"; }
            }
        },
    }, emptyCardFactory);


    const {
        fields: formFields,
        dirty,
        reset,
        submitting,
        submit,
    } = useForm({
        fields: {
            bundleTitle: useField({
                value: "",
                validates: (val) => {
                    if (!val) return "Bundle title is required";
                }
            }),
            offers: fields,
        },
        onSubmit,
        makeCleanAfterSubmit: true,
    });

    const {
        bundleTitle,
        offers,
    } = formFields;
    return (
        <Page
            title="Configure Bundle"
            primaryAction={{
                content: "Add bundle",
                icon: PlusIcon,
                onAction: () => addItem(),
            }}
        >
            <BlockStack gap="500">
                <Layout>
                    <Layout.Section>
                        <>
                            <Form onSubmit={submit}>
                                <div style={{ marginBottom: "1rem" }}>
                                    <Card>
                                        <Grid>
                                            <Grid.Cell columnSpan={{
                                                xs: 6, sm: 3, md: 3, lg: 6, xl: 6,
                                            }}
                                            >
                                                <TextField
                                                    {...bundleTitle}
                                                    value={bundleTitle.value}
                                                    label="Bundle Title"
                                                    placeholder="Bundle Title"
                                                    onChange={bundleTitle.onChange}
                                                    autoComplete="off"
                                                />
                                            </Grid.Cell>
                                        </Grid>
                                    </Card>
                                </div>
                                {offers.map(({
                                    title,
                                    thumbnailUrl,
                                    price,
                                    comparedPrice,
                                    numberOfProductsInBundle,
                                    ribbonText,
                                    mostPopular
                                }, key) => (
                                    <div key={key} style={{ marginBottom: "1rem" }}>
                                        <Card>
                                            <CardTitle
                                                title={`Bundle offer - ${key + 1}`}
                                                removeItem={() => removeItem(key)}
                                                bundleLength={offers.length}
                                                num={key}
                                            />
                                            <Grid>
                                                <Grid.Cell columnSpan={{
                                                    xs: 6, sm: 3, md: 3, lg: 6, xl: 6,
                                                }}
                                                >
                                                    <TextField
                                                        {...title}
                                                        value={title.value}
                                                        label="Title"
                                                        placeholder="Title"
                                                        onChange={title.onChange}
                                                        autoComplete="off"
                                                    />
                                                </Grid.Cell>
                                                <Grid.Cell columnSpan={{
                                                    xs: 6, sm: 3, md: 3, lg: 6, xl: 6,
                                                }}
                                                >
                                                    <TextField
                                                        {...thumbnailUrl}
                                                        label="Thumbnail url"
                                                        placeholder="Thumbnail url  (optional)"
                                                        autoComplete="off"
                                                    />
                                                </Grid.Cell>
                                                <Grid.Cell columnSpan={{
                                                    xs: 6, sm: 3, md: 3, lg: 6, xl: 6,
                                                }}
                                                >
                                                    <TextField
                                                        {...price}
                                                        label="Bundle price"
                                                        type="number"
                                                        placeholder="Price"
                                                        autoComplete="off"
                                                    />
                                                </Grid.Cell>
                                                <Grid.Cell columnSpan={{
                                                    xs: 6, sm: 3, md: 3, lg: 6, xl: 6,
                                                }}
                                                >
                                                    <TextField
                                                        {...comparedPrice}
                                                        label="Compared price"
                                                        placeholder="Compared price (optional)"
                                                        type="number"
                                                        autoComplete="off"
                                                    />
                                                </Grid.Cell>
                                                <Grid.Cell columnSpan={{
                                                    xs: 6, sm: 3, md: 3, lg: 6, xl: 6,
                                                }}
                                                >
                                                    <TextField
                                                        {...numberOfProductsInBundle}
                                                        label="Number of products in the Bundle"
                                                        placeholder="Number of products in the Bundle"
                                                        type="number"
                                                        autoComplete="off"
                                                    />
                                                </Grid.Cell>
                                                <Grid.Cell columnSpan={{
                                                    xs: 6, sm: 3, md: 3, lg: 6, xl: 6,
                                                }}
                                                >
                                                    <TextField
                                                        {...ribbonText}
                                                        value={ribbonText.value}
                                                        label="Ribbion text"
                                                        placeholder="Ribbion text (Optional)"
                                                        onChange={ribbonText.onChange}
                                                        autoComplete="off"
                                                    />
                                                </Grid.Cell>
                                                {/** most popular radio button */}
                                                <Grid.Cell columnSpan={{
                                                    xs: 6, sm: 3, md: 3, lg: 6, xl: 6,
                                                }}
                                                >
                                                    <Checkbox
                                                        checked={mostPopular.value}
                                                        onChange={mostPopular.onChange}
                                                        label="Most popular"
                                                    />
                                                </Grid.Cell>
                                            </Grid>
                                        </Card>
                                    </div>
                                ))}
                                <Layout.Section>
                                    <PageActions
                                        secondaryActions={[
                                            {
                                                content: "Cancel",
                                                loading: submitting,
                                                disabled: submitting,
                                                outline: true,
                                                onAction: reset,
                                            },
                                        ]}
                                        primaryAction={{
                                            content: "Save",
                                            loading: submitting,
                                            disabled: !dirty || submitting,
                                            onAction: () => submit(),
                                        }}
                                    />
                                </Layout.Section>
                            </Form>
                        </>
                    </Layout.Section>
                </Layout>
            </BlockStack>

        </Page>
    );
}