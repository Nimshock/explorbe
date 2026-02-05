    export const getPlaceholderGradient = (name: string): string => {
    const gradients = [
        'from-blue-400 to-purple-500',
        'from-green-400 to-blue-500',
        'from-purple-400 to-pink-500',
        'from-yellow-400 to-orange-500',
        'from-red-400 to-pink-500',
        'from-indigo-400 to-purple-500',
        'from-cyan-400 to-blue-500',
        'from-pink-400 to-rose-500',
        'from-teal-400 to-green-500',
        'from-orange-400 to-red-500',
    ]
    
    const hash = name.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0)
    const index = hash % gradients.length
    
    return gradients[index]
    }