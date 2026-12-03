
import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f2f2f2',
    paddingTop: 50,
    paddingHorizontal: 15
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    color: '#e63946'
  },

  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },

  loadingText: {
    fontSize: 18,
    marginTop: 10,
    color: '#555'
  },

  pokemonCard: {
    backgroundColor: '#ffffff',
    padding: 15,
    marginBottom: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#dddddd',
    elevation: 3
  },

  pokemonID: {
    fontSize: 14,
    color: '#777777',
    marginBottom: 5
  },

  pokemonName: {
    fontSize: 22,
    fontWeight: 'bold',
    textTransform: 'capitalize',
    marginBottom: 10,
    color: '#222222'
  },

  typeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between'
  },

  typeText: {
    fontSize: 14,
    backgroundColor: '#eeeeee',
    padding: 8,
    borderRadius: 5,
    textTransform: 'capitalize'
  },

  dateContainer: {
    backgroundColor: '#ffffff',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    alignItems: 'center',
    elevation: 3
  },

  dateText: {
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 15,
    color: '#333333'
  },

  dateButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    gap: 10
  },

  dateButton: {
    backgroundColor: '#e63946',
    padding: 12,
    borderRadius: 8,
    flex: 1,
    alignItems: 'center'
  },

  dateButtonText: {
    color: '#ffffff',
    fontWeight: 'bold'
  },

  todayButton: {
    marginTop: 10,
    backgroundColor: '#457b9d',
    padding: 10,
    borderRadius: 8,
    width: '100%',
    alignItems: 'center'
  },

  todayButtonText: {
    color: '#ffffff',
    fontWeight: 'bold'
  },

  dailyContainer: {
    marginBottom: 15
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333333'
  },

  assignmentText: {
    textAlign: 'center',
    fontSize: 14,
    color: '#666666',
    marginTop: 5,
    marginBottom: 10
  },

  emptyContainer: {
    backgroundColor: '#ffffff',
    padding: 20,
    borderRadius: 10,
    marginBottom: 10,
    alignItems: 'center'
  },

  emptyText: {
    fontSize: 17,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#555555'
  },

  emptySubText: {
    fontSize: 14,
    textAlign: 'center',
    color: '#777777',
    marginTop: 10
  }

});

export default styles;
