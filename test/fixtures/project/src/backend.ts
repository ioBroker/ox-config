export namespace AllowedByProject {
    export const value = 1;
}

export async function save(): Promise<void> {
    await Promise.resolve();
}

save();

export function untyped() {
    return AllowedByProject.value;
}
