export async function splitWords(text: string): Promise<string[]> {
    try {
        const process = Bun.spawn(
            [
                'python3',
                './src/modules/search-keyword/service/split_words.py',
                text,
            ],
            {
                stdout: 'pipe',
                stderr: 'pipe',
            }
        );
        const output = await new Response(process.stdout).text();
        const error = await new Response(process.stderr).text();
        if (error) {
            return text.split(' ');
        }
        const words = JSON.parse(output);
        if (!Array.isArray(words)) {
            throw new Error('Invalid output from Python script');
        }
        return words;
    } catch (error) {
        return text.split(' ');
    }
}