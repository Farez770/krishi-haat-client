import { Document, Font, Page, StyleSheet, Text, View, pdf } from "@react-pdf/renderer";

export type InvoiceOrder = {
  _id: string;
  tranId: string;
  createdAt: string;
  buyerName: string;
  buyerEmail: string;
  buyerPhone: string;
  deliveryAddress: string;
  deliveryDistrict: string;
  farmName: string;
  batchTitle: string;
  quantityKg: number;
  pricePerKg: number;
  deliveryCharge: number;
  totalAmount: number;
  paymentStatus: "paid" | "unpaid" | "refund_pending" | "refunded";
};

Font.register({ family: "Noto Sans Bengali", src: "/fonts/NotoSansBengali-Regular.ttf" });

const date = new Intl.DateTimeFormat("en-GB", { dateStyle: "long", timeZone: "Asia/Dhaka" });
const money = new Intl.NumberFormat("en-BD", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const graphemes = new Intl.Segmenter();
const green = "#14532d";
const styles = StyleSheet.create({
  page: { padding: 42, fontFamily: "Helvetica", fontSize: 11, color: "#173129", lineHeight: 1.4 },
  header: { backgroundColor: green, color: "#ffffff", padding: 22, marginBottom: 22 },
  brand: { fontFamily: "Helvetica-Bold", fontSize: 25 },
  subtitle: { fontSize: 12, marginTop: 10 },
  columns: { flexDirection: "row", gap: 20, marginBottom: 18 },
  column: { flexGrow: 1, flexBasis: 0 },
  heading: { fontFamily: "Helvetica-Bold", fontSize: 12, color: green, marginBottom: 6 },
  field: { marginBottom: 5 },
  label: { color: "#4b5563", fontSize: 9 },
  batch: { borderTopWidth: 1, borderTopColor: "#bbd2c3", paddingTop: 12, marginBottom: 14 },
  row: { flexDirection: "row", justifyContent: "space-between", gap: 12, padding: 8, borderBottomWidth: 1, borderBottomColor: "#dbe9df" },
  total: { backgroundColor: "#e6f4ea", fontFamily: "Helvetica-Bold", fontSize: 13, color: green },
});

function wrapLongWords(value: string) {
  return value.replace(/\S{30,}/gu, (word) => {
    const letters = [...graphemes.segment(word)].map(({ segment }) => segment);
    const lines = [];
    for (let start = 0; start < letters.length; start += 29) {
      lines.push(letters.slice(start, start + 29).join(""));
    }
    return lines.join("\n");
  });
}

function Field({ label, value }: { label: string; value: string }) {
  const textRuns = wrapLongWords(value).split(/([\u0980-\u09ff\u200c\u200d]+)/u);
  return (
    <View style={styles.field}>
      <Text style={styles.label} minPresenceAhead={14}>{label}</Text>
      <Text>
        {textRuns.map((part, index) => index % 2 === 0 ? part : (
          <Text key={index} style={{ fontFamily: "Noto Sans Bengali" }}>{part}</Text>
        ))}
      </Text>
    </View>
  );
}

function OrderInvoice({ order }: { order: InvoiceOrder }) {
  return (
    <Document title={`KrishiHaat Invoice ${order._id}`} author="KrishiHaat">
      <Page size="A4" style={styles.page}>
        <View style={styles.header} wrap={false}>
          <Text style={styles.brand}>KrishiHaat</Text>
          <Text style={styles.subtitle}>Harvest pre-order invoice</Text>
        </View>
        <View style={styles.columns}>
          <View style={styles.column}>
            <Text style={styles.heading}>Buyer details</Text>
            <Field label="Name" value={order.buyerName} />
            <Field label="Email" value={order.buyerEmail} />
            <Field label="Phone" value={order.buyerPhone} />
            <Field label="Delivery address" value={`${order.deliveryAddress}, ${order.deliveryDistrict}`} />
          </View>
          <View style={styles.column}>
            <Text style={styles.heading}>Order details</Text>
            <Field label="Order ID" value={order._id} />
            <Field label="Transaction ID" value={order.tranId} />
            <Field label="Order date" value={date.format(new Date(order.createdAt))} />
            <Field label="Payment status" value="Paid" />
          </View>
        </View>
        <View style={styles.batch}>
          <Text style={styles.heading}>Harvest batch</Text>
          <Field label="Batch title" value={order.batchTitle} />
          <Field label="Farm name" value={order.farmName} />
        </View>
        <View wrap={false}>
          <View style={styles.row}><Text>Quantity</Text><Text>{order.quantityKg} kg</Text></View>
          <View style={styles.row}><Text>Price per kg</Text><Text>BDT {money.format(order.pricePerKg)}</Text></View>
          <View style={styles.row}><Text>Delivery charge</Text><Text>BDT {money.format(order.deliveryCharge)}</Text></View>
          <View style={[styles.row, styles.total]}><Text>Total paid</Text><Text>BDT {money.format(order.totalAmount)}</Text></View>
        </View>
      </Page>
    </Document>
  );
}

export async function downloadOrderInvoice(order: InvoiceOrder) {
  const blob = await pdf(<OrderInvoice order={order} />).toBlob();
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `krishihaat-invoice-${order._id}.pdf`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
