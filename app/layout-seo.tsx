import { generateStructuredData } from '@/lib/seo-config';

/**
 * Schema.org JSON-LD script component
 * This helps search engines understand your content better
 * Usage: Add to your layout.tsx <head> section
 */
export function StructuredData() {
    const structuredData = generateStructuredData();

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
    );
}

export default StructuredData;
