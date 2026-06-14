import React from 'react';
import { Page, Text, View, Document, StyleSheet, Image } from '@react-pdf/renderer';

const styles = StyleSheet.create({
  page: { padding: 40, fontFamily: 'Helvetica' },
  header: { marginBottom: 20, borderBottomWidth: 1, borderBottomColor: '#ccc', paddingBottom: 10 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 5 },
  subtitle: { fontSize: 12, color: '#666' },
  section: { marginTop: 20, marginBottom: 10 },
  sectionTitle: { fontSize: 16, fontWeight: 'bold', marginBottom: 10, backgroundColor: '#f0f0f0', padding: 5 },
  itemTitle: { fontSize: 14, fontWeight: 'bold', marginTop: 10 },
  text: { fontSize: 11, marginBottom: 5, lineHeight: 1.4 },
  imageRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  imageContainer: { width: '48%', marginBottom: 15 },
  image: { width: '100%', height: 150, objectFit: 'cover' },
  caption: { fontSize: 9, color: '#666', marginTop: 3 },
});

interface ReportProps {
  property: any;
  rooms: any[];
  issues: any[];
}

export const EvidenceReport = ({ property, rooms, issues }: ReportProps) => (
  <Document>
    <Page size="A4" style={styles.page}>
      <View style={styles.header}>
        <Text style={styles.title}>RentReady Evidence Report</Text>
        <Text style={styles.subtitle}>{property.address}, {property.city}, {property.state} {property.zip}</Text>
        <Text style={styles.subtitle}>Move-in Date: {new Date(property.moveInDate).toLocaleDateString()}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Room Conditions</Text>
        {rooms.map((room) => (
          <View key={room.id} style={{ marginBottom: 15 }}>
            <Text style={styles.itemTitle}>{room.name}</Text>
            {room.notes && <Text style={styles.text}>Notes: {room.notes}</Text>}
            <View style={styles.imageRow}>
              {room.photos.map((photo: any) => (
                <View key={photo.id} style={styles.imageContainer}>
                  {/* Note: @react-pdf/renderer Image needs accessible URL. In production, this would be the signed/public URL */}
                  {photo.url && <Image src={photo.url} style={styles.image} />}
                  <Text style={styles.caption}>Taken: {new Date(photo.takenAt).toLocaleString()}</Text>
                  {photo.aiDescription && <Text style={styles.caption}>AI Note: {photo.aiDescription}</Text>}
                </View>
              ))}
            </View>
          </View>
        ))}
      </View>

      <View style={styles.section} break>
        <Text style={styles.sectionTitle}>Issue Log Timeline</Text>
        {issues.map((issue) => (
          <View key={issue.id} style={{ marginBottom: 15, borderLeftWidth: 2, borderLeftColor: '#ccc', paddingLeft: 10 }}>
            <Text style={styles.itemTitle}>{issue.title} - {issue.severity.toUpperCase()}</Text>
            <Text style={styles.text}>Logged: {new Date(issue.createdAt).toLocaleString()}</Text>
            <Text style={styles.text}>Location: {issue.location}</Text>
            <Text style={styles.text}>{issue.description}</Text>
            {issue.reportedToLandlord && <Text style={styles.text}>Reported to Landlord: {new Date(issue.reportedAt).toLocaleDateString()}</Text>}
            <View style={styles.imageRow}>
               {issue.photos.map((photo: any) => (
                <View key={photo.id} style={styles.imageContainer}>
                  {photo.url && <Image src={photo.url} style={styles.image} />}
                </View>
              ))}
            </View>
          </View>
        ))}
      </View>
    </Page>
  </Document>
);
