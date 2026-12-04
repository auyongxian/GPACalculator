import {StyleSheet} from 'react-native';

const styles = StyleSheet.create({
  screen: {flex: 1, backgroundColor: '#F3F6FA', paddingTop: 40, paddingHorizontal: 16},
  title: {fontSize: 26, fontWeight: 'bold', color: '#0F172A', marginVertical: 12},

  card: {backgroundColor: 'white', borderRadius: 14, padding: 16, marginBottom: 14,
         borderWidth: 1, borderColor: '#E2E8F0'},
  cardTitle: {fontSize: 18, fontWeight: 'bold', color: '#0F172A', marginBottom: 8},

  row: {flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
        paddingVertical: 12, borderTopWidth: 1, borderColor: '#EEF2F7'},

  sectionHeader: {backgroundColor: 'white', marginTop: 14, padding: 16, paddingBottom: 4,
                  borderTopLeftRadius: 14, borderTopRightRadius: 14, fontSize: 18,
                  fontWeight: 'bold', color: '#0F172A'},
  listRow: {backgroundColor: 'white', paddingHorizontal: 16},
  rowText: {fontSize: 16, color: '#1E293B'},
  smallText: {fontSize: 13, color: '#64748B'},

  emptyText: {backgroundColor: 'white', paddingHorizontal: 16, paddingBottom: 16, paddingTop: 4,
              fontSize: 15, color: '#94A3B8', fontStyle: 'italic'},
  badge: {borderRadius: 8, paddingVertical: 4, paddingHorizontal: 12},
  badgeText: {color: 'white', fontWeight: 'bold', fontSize: 15},
  label: {fontSize: 14, fontWeight: 'bold', color: '#64748B', marginTop: 10, marginBottom: 6},
  input: {borderWidth: 1, borderColor: '#CBD5E1', borderRadius: 10, padding: 12, fontSize: 16},

  buttonRow: {flexDirection: 'row', marginBottom: 14},
  button: {flex: 1, backgroundColor: '#0F9D8A', borderRadius: 24, padding: 14,
           alignItems: 'center', marginHorizontal: 4},
  outlineButton: {flex: 1, borderWidth: 2, borderColor: '#0F9D8A', borderRadius: 24, padding: 12,
                  alignItems: 'center', marginHorizontal: 4},

  deleteButton: {flex: 1, backgroundColor: '#DC2626', borderRadius: 24, padding: 14,
                 alignItems: 'center', marginHorizontal: 4},
  buttonText: {color: 'white', fontWeight: 'bold', fontSize: 16},
  outlineText: {color: '#0F9D8A', fontWeight: 'bold', fontSize: 16},

  gpaNumber: {fontSize: 64, fontWeight: 'bold', color: '#0F9D8A', textAlign: 'center'},
  statRow: {flexDirection: 'row', justifyContent: 'space-around', marginTop: 10},
  statNumber: {fontSize: 22, fontWeight: 'bold', color: '#0F172A', textAlign: 'center'},
  statLabel: {fontSize: 13, color: '#64748B', textAlign: 'center'},

  honours: {fontSize: 20, fontWeight: 'bold', color: '#2563EB', textAlign: 'center', marginTop: 6},
  resultText: {fontSize: 16, color: '#0F172A', marginTop: 12, textAlign: 'center'},
});

export default styles;
