
export enum Tag {
  ANGULAR = 'ANGULAR',
  TYPESCRIPT = 'TYPESCRIPT',
  REACT = 'REACT',
  NODEJS = 'NODEJS',
  PYTHON = 'PYTHON',
  CSHARP = 'CSHARP',
  ASPNET = 'ASPNET',
  JAVASCRIPT = 'JAVASCRIPT',
  JAVA = 'JAVA'
  // Add other tags as needed
}

// Add this function to get colors for tags
export function getTagColor(tag: Tag): string {
  const tagColors: Record<Tag, string> = {
    [Tag.ANGULAR]: 'red',
    [Tag.TYPESCRIPT]: 'blue',
    [Tag.REACT]: 'cyan',
    [Tag.NODEJS]: 'green',
    [Tag.PYTHON]: 'orange',
    [Tag.ASPNET]: 'red',
    [Tag.JAVA ]: 'red',
    [Tag.CSHARP ]: 'red',
    [Tag. JAVASCRIPT ]: 'red',
    // Add colors for other tags
  };

  return tagColors[tag] || 'red'; // Default color if tag not found
}
