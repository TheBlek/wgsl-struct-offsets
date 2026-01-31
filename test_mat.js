import { WgslReflect } from './wgsl_reflect.module.js';

const testCode = `
struct MyStruct {
    a: mat3x3,
    b: mat3x3f,
}
`;

console.log("Testing mat3x3 vs mat3x3f:");
try {
    const reflect = new WgslReflect(testCode);
    console.log("Structs found:", reflect.structs.length);
    reflect.structs.forEach(s => {
        console.log(`\nStruct ${s.name}:`);
        console.log(`  align: ${s.align}, size: ${s.size}`);
        console.log("  Members:");
        s.members.forEach(m => {
            console.log(`    ${m.name}: offset=${m.offset}, align=${m.align}, size=${m.size}, type=${m.type?.name}`);
        });
    });
} catch (e) {
    console.error("Error:", e.message);
}
