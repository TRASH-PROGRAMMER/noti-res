import { Pressable, StyleSheet, Text, View } from 'react-native';

export type MenuOption = 'alertas' | 'mesas' | 'comandas';

type MenuInferiorProps = {
  selected: MenuOption;
  onSelect: (option: MenuOption) => void;
};

const options: { id: MenuOption; label: string }[] = [
  { id: 'alertas', label: 'Alertas' },
  { id: 'mesas', label: 'Mesas' },
  { id: 'comandas', label: 'Comandas' },
];

export default function MenuInferior({ selected, onSelect }: MenuInferiorProps) {
  return (
    <View accessibilityRole="toolbar" style={menuStyles.container}>
      <View style={menuStyles.bar}>
        {options.map((option) => {
          const isSelected = selected === option.id;

          return (
            <Pressable
              key={option.id}
              accessibilityRole="tab"
              accessibilityState={{ selected: isSelected }}
              onPress={() => onSelect(option.id)}
              style={({ pressed }) => [
                menuStyles.option,
                isSelected && menuStyles.selectedOption,
                pressed && menuStyles.pressedOption,
              ]}
            >
              <Text style={[menuStyles.label, isSelected && menuStyles.selectedLabel]}>
                {option.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const menuStyles = StyleSheet.create({
  container: {
    width: '100%',
    maxWidth: 760,
    alignSelf: 'center',
    paddingBottom: 8,
  },
  bar: {
    flexDirection: 'row',
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    padding: 6,
    shadowColor: '#172B4D',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 3,
  },
  option: {
    minHeight: 52,
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
    paddingHorizontal: 8,
  },
  selectedOption: {
    backgroundColor: '#1687D9',
  },
  pressedOption: {
    opacity: 0.78,
  },
  label: {
    color: '#526176',
    fontSize: 14,
    fontWeight: '600',
  },
  selectedLabel: {
    color: '#FFFFFF',
  },
});
