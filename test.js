// Test file for WGSL struct offset calculator
import { WgslReflect } from './wgsl_reflect.module.js';

// Test case 1: Simple struct from the spec
const test1 = `
struct A {
    u: f32,
    v: f32,
    w: vec2<f32>,
    x: f32
}
`;

// Test case 2: Complex struct with nested types
const test2 = `
struct A {
    u: f32,
    v: f32,
    w: vec2<f32>,
    x: f32
}

struct B {
    a: vec2<f32>,
    b: vec3<f32>,
    c: f32,
    d: f32,
    e: A,
    f: vec3<f32>,
    g: array<A, 3>,
    h: i32
}
`;

// Test case 3: With explicit align and size
const test3 = `
struct A {
    u: f32,
    v: f32,
    w: vec2<f32>,
    @size(16) x: f32
}
`;

console.log("Test 1: Simple struct A");
try {
    const reflect1 = new WgslReflect(test1);
    console.log("Structs found:", reflect1.structs.length);
    reflect1.structs.forEach(s => {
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

console.log("\n\nTest 2: Complex struct B with nested A");
try {
    const reflect2 = new WgslReflect(test2);
    console.log("Structs found:", reflect2.structs.length);
    reflect2.structs.forEach(s => {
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

console.log("\n\nTest 3: Struct with @size attribute");
try {
    const reflect3 = new WgslReflect(test3);
    console.log("Structs found:", reflect3.structs.length);
    reflect3.structs.forEach(s => {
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

// Test case 4: Invalid type (should throw error)
const test4 = `
struct MyStruct {
    member: f32,
    matrix: matx3f,
}
`;

console.log("\n\nTest 4: Invalid type (should throw error)");
try {
    const reflect4 = new WgslReflect(test4);
    console.log("Structs found:", reflect4.structs.length);
    reflect4.structs.forEach(s => {
        console.log(`\nStruct ${s.name}:`);
        console.log(`  align: ${s.align}, size: ${s.size}`);
        console.log("  Members:");
        s.members.forEach(m => {
            console.log(`    ${m.name}: offset=${m.offset}, align=${m.align}, size=${m.size}, type=${m.type?.name}`);
        });
    });
    console.log("ERROR: Should have thrown an error for invalid type 'matx3f'");
} catch (e) {
    console.log("✓ Correctly threw error:", e.message);
}

// Test case 5: Invalid bare matrix type (should throw error)
const test5 = `
struct MyStruct {
    a: mat3x3,
    b: f32,
}
`;

console.log("\n\nTest 5: Invalid bare matrix type (should throw error)");
try {
    const reflect5 = new WgslReflect(test5);
    console.log("Structs found:", reflect5.structs.length);
    reflect5.structs.forEach(s => {
        console.log(`\nStruct ${s.name}:`);
        console.log(`  align: ${s.align}, size: ${s.size}`);
        console.log("  Members:");
        s.members.forEach(m => {
            console.log(`    ${m.name}: offset=${m.offset}, align=${m.align}, size=${m.size}, type=${m.type?.name}`);
        });
    });
    console.log("ERROR: Should have thrown an error for bare matrix type 'mat3x3'");
} catch (e) {
    console.log("✓ Correctly threw error:", e.message);
}

// Test case 6: Valid matrix forms (should work)
const test6 = `
struct MyStruct {
    a: mat3x3<f32>,
    b: mat3x3f,
    c: mat2x2h,
}
`;

console.log("\n\nTest 6: Valid matrix forms (should work)");
try {
    const reflect6 = new WgslReflect(test6);
    console.log("Structs found:", reflect6.structs.length);
    reflect6.structs.forEach(s => {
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
