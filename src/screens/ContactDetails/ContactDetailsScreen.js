import React, {useMemo} from 'react';
import {View, Text, StyleSheet, SafeAreaView} from 'react-native';
import {useContacts} from '../../utils/ContactContext';
import {Colors, Fonts, Spacing, GlobalStyles} from '../../styles/globalStyles';
import {formatContactName} from '../../data/contactsData';

const ContactDetailsScreen = ({route}) => {
  const {contacts} = useContacts();
  const {contactId} = route.params;

  const contact = useMemo(
    () => contacts.find((c) => c.id === contactId),
    [contacts, contactId],
  );

  if (!contact) {
    return (
      <SafeAreaView style={[GlobalStyles.container, GlobalStyles.centered]}>
        <Text>No contact found.</Text>
      </SafeAreaView>
    );
  }

  const fullName = formatContactName(contact);

  return (
    <SafeAreaView style={GlobalStyles.container}>
      <View style={[GlobalStyles.card, styles.card]}>
        <Text style={styles.name}>{fullName}</Text>
        <Text style={styles.label}>Email</Text>
        <Text style={styles.value}>{contact.email}</Text>

        <Text style={styles.label}>Phone</Text>
        <Text style={styles.value}>{contact.phone}</Text>

        <Text style={styles.label}>Company</Text>
        <Text style={styles.value}>{contact.company || 'No company'}</Text>

        <Text style={styles.label}>Notes</Text>
        <Text style={styles.value}>{contact.notes || 'No notes'}</Text>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  card: {
    marginTop: Spacing.lg,
  },
  name: {
    fontSize: Fonts.large,
    fontWeight: 'bold',
    color: Colors.text.primary,
    marginBottom: Spacing.md,
  },
  label: {
    fontSize: Fonts.small,
    color: Colors.text.secondary,
    marginTop: Spacing.sm,
  },
  value: {
    fontSize: Fonts.medium,
    color: Colors.text.primary,
  },
});

export default ContactDetailsScreen;
