export function getSpecialAttacks({ special }) {
    const result = [];
    for (const item of special) {
        const { id, name, icon, description='Описание недоступно' } = item;
        result.push({ id, name, description, icon });
    }
    return result;
}
