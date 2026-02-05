    const BASE_URL = 'https://en.wikipedia.org/api/rest_v1/page';


    interface WikipediaThumbnail {
    source: string;
    width: number;
    height: number;
    }

    interface WikipediaContentUrls {
    desktop: {
        page: string;
        revisions: string;
        edit: string;
        talk: string;
    };
    mobile: {
        page: string;
        revisions: string;
        edit: string;
        talk: string;
    };
    }

    interface WikipediaApiResponse {
    type: string;
    title: string;
    displaytitle: string;
    extract: string;
    extract_html?: string;
    thumbnail?: WikipediaThumbnail;
    content_urls?: WikipediaContentUrls;
    }

    interface WikipediaPage {
    title: string;
    extract: string;
    thumbnail?: WikipediaThumbnail;
    content_urls?: WikipediaContentUrls;
    }

    interface WikipediaRelatedResponse {
    pages: WikipediaPage[];
    }

    export interface WikipediaSummary {
    title: string;
    extract: string;
    thumbnail?: string;
    url: string;
    }

    export interface WikipediaSearchResult {
    title: string;
    extract: string;
    thumbnail?: string;
    }


    const getWikipediaSummary = async (
    title: string
    ): Promise<WikipediaSummary | null> => {
    try {
        const encodedTitle = encodeURIComponent(title);
        const response = await fetch(`${BASE_URL}/summary/${encodedTitle}`);

        if (!response.ok) {
        console.log(`Wikipedia: No article found for "${title}"`);
        return null;
        }

        const data: WikipediaApiResponse = await response.json();


        if (data.type === 'disambiguation') {
        console.log(`Wikipedia: "${title}" is a disambiguation page`);
        return null;
        }

        const summary: WikipediaSummary = {
        title: data.title,
        extract: data.extract,
        thumbnail: data.thumbnail?.source,
        url: data.content_urls?.desktop?.page || `https://en.wikipedia.org/wiki/${encodedTitle}`,
        };

        console.log(`✅ Wikipedia summary found for "${title}"`);
        return summary;
    } catch (error) {
        console.error('Error fetching Wikipedia summary:', error);
        return null;
    }
    };


    const searchWikipedia = async (query: string): Promise<WikipediaSearchResult[]> => {
    try {
        const encodedQuery = encodeURIComponent(query);
        const response = await fetch(`${BASE_URL}/related/${encodedQuery}`);

        if (!response.ok) {
        console.log(`Wikipedia: No results for "${query}"`);
        return [];
        }

        const data: WikipediaRelatedResponse = await response.json();
        const pages = data.pages || [];

        const results: WikipediaSearchResult[] = pages.map((page: WikipediaPage) => ({
        title: page.title,
        extract: page.extract,
        thumbnail: page.thumbnail?.source,
        }));

        console.log(`✅ Found ${results.length} Wikipedia results for "${query}"`);
        return results;
    } catch (error) {
        console.error('Error searching Wikipedia:', error);
        return [];
    }
    };


    const getAttractionDescription = async (attractionName: string): Promise<string> => {
    try {
        const summary = await getWikipediaSummary(attractionName);

        if (summary && summary.extract) {
        return summary.extract;
        }

        return `No hay información disponible para ${attractionName}.`;
    } catch (error) {
        console.error('Error getting attraction description:', error);
        return `No hay información disponible para ${attractionName}.`;
    }
    };

    const wikipediaService = {
    getWikipediaSummary,
    searchWikipedia,
    getAttractionDescription,
    };

    export { wikipediaService };
    export default wikipediaService;