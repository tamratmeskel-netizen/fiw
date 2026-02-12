/**
 * Performance Testing Script
 * Tests the optimized API with various scenarios
 */

const axios = require('axios');

const API_BASE = 'http://localhost:8787';

// Test cases
const TEST_CASES = [
  { name: 'Fight Club (Movie)', type: 'movie', tmdbId: '550' },
  { name: 'Breaking Bad S1E1 (TV)', type: 'tv', tmdbId: '1396', season: 1, episode: 1 },
  { name: 'Inception (Movie)', type: 'movie', tmdbId: '27205' },
  { name: 'The Dark Knight (Movie)', type: 'movie', tmdbId: '155' },
];

async function testEndpoint(testCase) {
  const { name, type, tmdbId, season, episode } = testCase;
  
  let url = `${API_BASE}/api/streams/${type}/${tmdbId}`;
  if (season && episode) {
    url += `?season=${season}&episode=${episode}`;
  }
  
  console.log(`\n${'='.repeat(60)}`);
  console.log(`Testing: ${name}`);
  console.log(`URL: ${url}`);
  console.log(`${'='.repeat(60)}`);
  
  const startTime = Date.now();
  
  try {
    const response = await axios.get(url);
    const duration = Date.now() - startTime;
    const data = response.data;
    
    console.log(`✅ SUCCESS in ${duration}ms`);
    console.log(`   From Cache: ${data.fromCache ? 'YES' : 'NO'}`);
    console.log(`   Total Duration: ${data.totalDuration}ms`);
    console.log(`   Streams Found: ${data.count}`);
    console.log(`   Provider Timings:`);
    
    // Sort providers by timing
    const timings = Object.entries(data.providerTimings || {})
      .sort((a, b) => (a[1] || 9999) - (b[1] || 9999));
    
    for (const [provider, time] of timings) {
      const status = time === null ? '❌ FAILED' : 
                     time >= 4000 ? '⏱️  TIMEOUT' : 
                     time < 1000 ? '🚀 FAST' : '✓';
      console.log(`      ${provider.padEnd(15)} ${status.padEnd(10)} ${time !== null ? time + 'ms' : 'N/A'}`);
    }
    
    if (data.streams && data.streams.length > 0) {
      console.log(`\n   Sample Streams:`);
      data.streams.slice(0, 3).forEach((stream, i) => {
        console.log(`      ${i + 1}. ${stream.title || 'Untitled'}`);
        console.log(`         Quality: ${stream.quality || 'Unknown'} | Provider: ${stream.provider || 'Unknown'}`);
      });
    }
    
    return { success: true, duration, data };
    
  } catch (error) {
    const duration = Date.now() - startTime;
    console.log(`❌ FAILED in ${duration}ms`);
    console.log(`   Error: ${error.message}`);
    if (error.response) {
      console.log(`   Status: ${error.response.status}`);
      console.log(`   Response: ${JSON.stringify(error.response.data, null, 2)}`);
    }
    return { success: false, duration, error: error.message };
  }
}

async function testCachePerformance(testCase) {
  console.log(`\n${'='.repeat(60)}`);
  console.log(`CACHE PERFORMANCE TEST`);
  console.log(`${'='.repeat(60)}`);
  
  // First request (cold)
  console.log('\n1️⃣  First Request (Cold - No Cache):');
  const result1 = await testEndpoint(testCase);
  
  // Second request (should be cached)
  console.log('\n2️⃣  Second Request (Should be Cached):');
  const result2 = await testEndpoint(testCase);
  
  if (result1.success && result2.success) {
    const speedup = ((result1.duration / result2.duration) * 100).toFixed(0);
    console.log(`\n📊 Cache Performance:`);
    console.log(`   Cold Request: ${result1.duration}ms`);
    console.log(`   Cached Request: ${result2.duration}ms`);
    console.log(`   Speedup: ${speedup}% faster`);
  }
}

async function getCacheStats() {
  try {
    const response = await axios.get(`${API_BASE}/api/cache/stats`);
    console.log(`\n📦 Cache Statistics:`);
    console.log(JSON.stringify(response.data, null, 2));
  } catch (error) {
    console.log(`❌ Failed to get cache stats: ${error.message}`);
  }
}

async function clearCache() {
  try {
    const response = await axios.post(`${API_BASE}/api/cache/clear`);
    console.log(`\n🗑️  Cache Cleared: ${response.data.message}`);
  } catch (error) {
    console.log(`❌ Failed to clear cache: ${error.message}`);
  }
}

async function runAllTests() {
  console.log(`\n${'#'.repeat(60)}`);
  console.log(`   TMDB EMBED API - PERFORMANCE TEST SUITE`);
  console.log(`${'#'.repeat(60)}`);
  
  // Clear cache before starting
  await clearCache();
  
  // Test all endpoints
  const results = [];
  for (const testCase of TEST_CASES) {
    const result = await testEndpoint(testCase);
    results.push({ testCase, result });
    await new Promise(resolve => setTimeout(resolve, 1000)); // Wait 1s between tests
  }
  
  // Test cache performance
  await testCachePerformance(TEST_CASES[0]);
  
  // Show cache stats
  await getCacheStats();
  
  // Summary
  console.log(`\n${'='.repeat(60)}`);
  console.log(`SUMMARY`);
  console.log(`${'='.repeat(60)}`);
  
  const successful = results.filter(r => r.result.success).length;
  const failed = results.filter(r => !r.result.success).length;
  const avgDuration = results
    .filter(r => r.result.success)
    .reduce((sum, r) => sum + r.result.duration, 0) / successful;
  
  console.log(`✅ Successful: ${successful}/${results.length}`);
  console.log(`❌ Failed: ${failed}/${results.length}`);
  console.log(`⏱️  Average Duration: ${avgDuration.toFixed(0)}ms`);
  
  const under3s = results.filter(r => r.result.success && r.result.duration < 3000).length;
  console.log(`🎯 Under 3 seconds: ${under3s}/${successful} (${((under3s/successful)*100).toFixed(0)}%)`);
}

// Run tests
if (require.main === module) {
  runAllTests().catch(console.error);
}

module.exports = { testEndpoint, testCachePerformance, getCacheStats, clearCache };
