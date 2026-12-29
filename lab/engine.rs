// Apache-2.0. Browser adapter for the pinned EonLociDB domain crate.
#[path = "domain.rs"]
mod domain;
use domain::{Query, Reading};

// One bit per matching row. The generator obtains DATA from the public CLI.
include!("fixture.rs");
#[unsafe(no_mangle)]
pub extern "C" fn select(hour: u8, above_mm: u16, west: i32, east: i32, south: i32, north: i32) -> u32 {
    let q = Query { hour, above_mm, x: west..=east, y: south..=north };
    q.select(&DATA).iter().fold(0, |mask, (row, _)| {
        let index = DATA.iter().position(|r| std::ptr::eq(r, *row)).unwrap();
        mask | (1 << index)
    })
}
